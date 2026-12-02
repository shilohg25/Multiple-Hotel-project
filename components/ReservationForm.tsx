'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Hotel, Room } from '@/types/app';
import { addDays, staffBookingMinDate, toISODate } from '@/lib/date';
import { currency } from '@/lib/money';
import { defaultWalkInCheckIn, stayDatesReady, walkInPreviewNights } from '@/lib/walkin-preview';
import { calculateDownpayment, downpaymentLabel } from '@/lib/downpayment';
import { roomAmountLabel } from '@/lib/hotel-pricing';
import { BILL_LATER_SOURCES, DIRECT_BOOKING_SOURCES, FULL_PREPAID_OTA_SOURCES, clampGuestCount, quotePublicStay } from '@/lib/public-quote';
import { queueOfflineItem } from '@/lib/offline/db';
import { EMPTY_HOTEL_MESSAGE_EN } from '@/lib/empty-hotel';
import { EmptyHotelState } from '@/components/EmptyHotelState';

export function ReservationForm({
  hotels,
  rooms,
  emptyHotelMessage = EMPTY_HOTEL_MESSAGE_EN,
  previewPendingLabel = 'Choose check-in and check-out dates to see the stay total.'
}: {
  hotels: Hotel[];
  rooms: Room[];
  emptyHotelMessage?: string;
  previewPendingLabel?: string;
}) {
  const router = useRouter();
  const activeRooms = useMemo(() => rooms.filter((room) => room.active), [rooms]);
  const firstHotelWithRooms = useMemo(
    () => hotels.find((item) => activeRooms.some((room) => room.hotel_id === item.id)),
    [activeRooms, hotels]
  );

  const [hotelId, setHotelId] = useState(() => firstHotelWithRooms?.id || hotels[0]?.id || '');
  const [roomId, setRoomId] = useState('');
  const [hotelWasSelected, setHotelWasSelected] = useState(false);
  const [checkIn, setCheckIn] = useState(() => defaultWalkInCheckIn(firstHotelWithRooms?.timezone || hotels[0]?.timezone));
  const [checkOut, setCheckOut] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [withBreakfast, setWithBreakfast] = useState(true);
  const [bookingSource, setBookingSource] = useState('walk_in');
  const [paymentKind, setPaymentKind] = useState('desk_cash');
  const [paymentReference, setPaymentReference] = useState('');
  const [otaName, setOtaName] = useState('');
  const [deskPayment, setDeskPayment] = useState('');
  const [surcharge, setSurcharge] = useState('0');
  const [manualDownpayment, setManualDownpayment] = useState('0');
  const [message, setMessage] = useState('');
  const [offlineDraft, setOfflineDraft] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);

  const hotel = useMemo(() => hotels.find((item) => item.id === hotelId), [hotelId, hotels]);
  const today = staffBookingMinDate(hotel?.timezone);
  const visibleRooms = useMemo(() => activeRooms.filter((room) => room.hotel_id === hotelId), [activeRooms, hotelId]);
  const selectedRoom = useMemo(() => visibleRooms.find((room) => room.id === roomId) || visibleRooms[0], [roomId, visibleRooms]);
  const hasAnyRooms = Boolean(firstHotelWithRooms);

  useEffect(() => {
    if (!hotels.length) {
      if (hotelId) setHotelId('');
      if (roomId) setRoomId('');
      return;
    }

    const selectedHotelExists = hotels.some((item) => item.id === hotelId);
    if (!selectedHotelExists) {
      setHotelId(firstHotelWithRooms?.id || hotels[0].id);
      setRoomId('');
      setHotelWasSelected(false);
      return;
    }

    if (!visibleRooms.length && firstHotelWithRooms && !hotelWasSelected) {
      setHotelId(firstHotelWithRooms.id);
      setRoomId('');
      return;
    }

    if (visibleRooms.length && (!roomId || !visibleRooms.some((room) => room.id === roomId))) {
      setRoomId(visibleRooms[0].id);
      return;
    }

    if (!visibleRooms.length && roomId) {
      setRoomId('');
    }
  }, [firstHotelWithRooms, hotelId, hotelWasSelected, hotels, roomId, visibleRooms]);

  function handleHotelChange(nextHotelId: string) {
    setHotelId(nextHotelId);
    setRoomId('');
    setHotelWasSelected(true);
  }

  const datesReady = stayDatesReady(checkIn, checkOut);
  const nights = walkInPreviewNights(checkIn, checkOut);
  const roomCapacity = Math.max(1, Math.floor(Number(selectedRoom?.capacity || 1)));
  const guests = clampGuestCount(guestCount, roomCapacity);
  const quoteInput = hotel && selectedRoom
    ? {
      hotelSlug: hotel.slug,
      roomTypeName: selectedRoom.room_type_name,
      nightlyRate: Number(selectedRoom.base_rate || 0),
      guestCount: guests,
      withBreakfast,
      downpaymentType: hotel.downpayment_type,
      defaultPercent: Number(hotel.default_downpayment_percent || 0),
      defaultAmount: Number(hotel.default_downpayment_amount || 0)
    }
    : null;
  // Breakfast flags depend on the hotel/room, not the stay dates. Use a 1-night window
  // only for those flags; never show its totals in the preview.
  const policyQuote = quoteInput
    ? quotePublicStay({
      ...quoteInput,
      checkIn: today,
      checkOut: toISODate(addDays(today, 1))
    })
    : null;
  const quote = quoteInput && datesReady
    ? quotePublicStay({
      ...quoteInput,
      checkIn,
      checkOut
    })
    : null;
  const fullPrepaid = (FULL_PREPAID_OTA_SOURCES as readonly string[]).includes(bookingSource) && paymentKind === 'ota_prepaid';
  const billLater = (BILL_LATER_SOURCES as readonly string[]).includes(bookingSource) && paymentKind === 'invoice';
  const directBooking = (DIRECT_BOOKING_SOURCES as readonly string[]).includes(bookingSource);
  const surchargeAmount = Number(surcharge || 0);
  const stayTotal = datesReady ? (quote?.total || 0) + surchargeAmount : 0;
  const downpayment = !datesReady || !hotel || !quote
    ? 0
    : quote.fixedDownpaymentPercent != null
      ? Math.round(stayTotal * quote.fixedDownpaymentPercent) / 100
      : calculateDownpayment({
        hotel,
        total: stayTotal,
        nightlyRate: quote.nightlyRate,
        manualAmount: Number(manualDownpayment || 0)
      });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hotel || !selectedRoom) {
      setMessage('Choose a hotel and room before saving the reservation.');
      return;
    }
    if (!datesReady || !quote) {
      setMessage(previewPendingLabel);
      return;
    }
    const paid = billLater ? 0 : fullPrepaid ? stayTotal : Number(deskPayment || 0);
    if (!['walk_in', 'booking_dot_com', 'trip_dot_com', 'agoda', 'expedia', 'lgu', 'company', ...DIRECT_BOOKING_SOURCES].includes(bookingSource)) {
      setMessage('Pencil bookings are not allowed. This source needs a payment record before the room is held.');
      return;
    }
    if (!billLater && !fullPrepaid && paid + 0.001 < downpayment) {
      setMessage('A room cannot be held without a payment that covers the down payment.');
      return;
    }
    if (fullPrepaid && Math.abs(paid - stayTotal) > 0.009) {
      setMessage('OTA prepaid must equal the stay total. The OTA collects the full stay.');
      return;
    }
    if (!billLater && paid > stayTotal + 0.001) {
      setMessage('The payment cannot be more than the stay total.');
      return;
    }
    const needsReference = paymentKind === 'bank_transfer' || paymentKind === 'ota_prepaid' || paymentKind === 'invoice';
    if (needsReference && !paymentReference.trim()) {
      setMessage(paymentKind === 'invoice' ? 'An invoice or billing reference is required.' : 'A reference number is required.');
      return;
    }
    if (paymentKind === 'ota_prepaid' && bookingSource !== 'walk_in' && !otaName.trim()) {
      setMessage('The OTA name is required.');
      return;
    }

    setMessage('');
    setLoading(true);
    const form = new FormData(event.currentTarget);
    form.set('hotel_id', hotel.id);
    form.set('room_id', selectedRoom.id);
    form.set('guest_count', String(guests));
    form.set('with_breakfast', quote?.withBreakfast ? 'true' : 'false');
    form.set('posted_room_rate', String(quote?.nightlyRate || selectedRoom.base_rate));
    form.set('total_amount', String((quote?.roomTotal || 0) + surchargeAmount));
    form.set('downpayment_required', String(downpayment));
    form.set('booking_source', bookingSource);
    form.set('payment_kind', bookingSource === 'walk_in' ? 'desk_cash' : paymentKind);
    form.set('payment_reference', paymentReference);
    form.set('ota_name', otaName);
    form.set('desk_payment', String(paid));
    form.set('surcharge_amount', String(Number(surcharge || 0)));
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'application/json' }
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(json.error || 'Failed to save reservation');
        return;
      }
      router.push(`/reservations/${json.reservation.id}`);
    } catch {
      setOfflineDraft(payload);
      setMessage('Network unavailable. A local draft does not hold the room.');
    } finally {
      setLoading(false);
    }
  }

  async function saveOfflineDraft() {
    if (!offlineDraft) return;
    setLoading(true);
    try {
      await queueOfflineItem('reservation_draft', { ...offlineDraft, status: 'tentative' });
      setOfflineDraft(null);
      setMessage('Saved locally. It will not hold a room until it syncs as a paid walk-in.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to save offline draft.');
    } finally {
      setLoading(false);
    }
  }

  if (!hotels.length) {
    return <EmptyHotelState message={emptyHotelMessage} />;
  }

  if (!hasAnyRooms) {
    return (
      <div className="card space-y-4 p-6 text-sm text-slate-500">
        <p>Create at least one room/unit before adding reservations.</p>
        <Link href="/rooms" className="btn-primary">Go to Rooms / Units</Link>
      </div>
    );
  }

  if (!hotel || !visibleRooms.length) {
    return (
      <div className="card space-y-4 p-6 text-sm text-slate-500">
        <div className="space-y-2">
          <label>Hotel</label>
          <select name="hotel_id" value={hotelId} onChange={(event) => handleHotelChange(event.target.value)} className="w-full">
            {hotels.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <p>{hotel?.name || 'This hotel/property'} has no active rooms/units yet. Add rooms/units first or choose another hotel.</p>
        {hotel ? <Link href={`/rooms?hotel=${hotel.id}&focus=add`} className="btn-primary">Add rooms/units for this hotel</Link> : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-5 p-6 lg:grid-cols-2">
      {message ? <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 lg:col-span-2">{message}</div> : null}

      <div className="space-y-2">
        <label>Hotel</label>
        <select name="hotel_id" value={hotelId} onChange={(event) => handleHotelChange(event.target.value)} className="w-full">
          {hotels.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label>Room</label>
        <select name="room_id" value={selectedRoom.id} onChange={(event) => setRoomId(event.target.value)} className="w-full">
          {visibleRooms.map((room) => <option key={room.id} value={room.id}>{room.name} - {room.room_type_name || 'Room'}</option>)}
        </select>
      </div>

      <div className="space-y-2">
        <label>Guest name</label>
        <input name="guest_name" required className="w-full" />
      </div>
      <div className="space-y-2">
        <label>Guest email</label>
        <input name="guest_email" type="email" className="w-full" placeholder="Used for manual email drafts" />
      </div>
      <div className="space-y-2">
        <label>Guest phone</label>
        <input name="guest_phone" className="w-full" />
      </div>
      <div className="space-y-2">
        <label>Booking source</label>
        <select name="booking_source" className="w-full" value={bookingSource} onChange={(event) => {
          const next = event.target.value;
          setBookingSource(next);
          if (next === 'walk_in' || (DIRECT_BOOKING_SOURCES as readonly string[]).includes(next)) setPaymentKind('desk_cash');
          else if (next === 'lgu' || next === 'company') setPaymentKind('invoice');
          else setPaymentKind('ota_prepaid');
          if (next === 'booking_dot_com') setOtaName('Booking.com');
          else if (next === 'trip_dot_com') setOtaName('Trip.com');
          else if (next === 'agoda') setOtaName('Agoda');
          else if (next === 'expedia') setOtaName('Expedia');
        }}>
          <option value="walk_in">Walk-in</option>
          <option value="booking_dot_com">Booking.com</option>
          <option value="trip_dot_com">Trip.com</option>
          <option value="agoda">Agoda</option>
          <option value="expedia">Expedia</option>
          <option value="lgu">LGU</option>
          <option value="company">Company</option>
          <option value="facebook">Facebook</option>
          <option value="phone">Phone</option>
          <option value="online">Online booking form</option>
          <option value="direct">Direct</option>
          <option value="other">Other</option>
        </select>
        {!['walk_in', 'booking_dot_com', 'trip_dot_com', 'agoda', 'expedia', 'lgu', 'company', ...DIRECT_BOOKING_SOURCES].includes(bookingSource) ? <p className="text-sm text-red-700">Pencil bookings are not allowed. This source needs a payment record before the room is held.</p> : null}
      </div>

      <div className="space-y-2">
        <label>Check-in</label>
        <input name="check_in" type="date" required min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className="w-full" />
      </div>
      <div className="space-y-2">
        <label>Check-out</label>
        <input name="check_out" type="date" required min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="w-full" />
      </div>
      <div className="space-y-2">
        <label>Number of guests</label>
        <select name="guest_count" value={guests} onChange={(event) => setGuestCount(clampGuestCount(Number(event.target.value || 1), roomCapacity))} className="w-full">
          {Array.from({ length: roomCapacity }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>{count}</option>
          ))}
        </select>
        <p className="text-sm text-slate-600">This room allows up to {roomCapacity} guests.</p>
      </div>
      <div className="space-y-2">
        <label>Breakfast</label>
        {policyQuote?.breakfastChoiceEnabled ? (
          <select name="with_breakfast" className="w-full" value={withBreakfast ? 'true' : 'false'} onChange={(event) => setWithBreakfast(event.target.value === 'true')}>
            <option value="true">Yes, breakfast included</option>
            <option value="false">No - room only</option>
          </select>
        ) : policyQuote?.breakfastIncluded ? (
          <p className="rounded-md bg-slate-50 px-3 py-2 text-sm">Breakfast for 2 is included in the room rate.</p>
        ) : (
          <p className="rounded-md bg-slate-50 px-3 py-2 text-sm">Room only</p>
        )}
      </div>
      {bookingSource !== 'walk_in' && ['booking_dot_com', 'trip_dot_com', 'agoda', 'expedia', 'lgu', 'company'].includes(bookingSource) ? (
        <div className="space-y-2">
          <label>How it was paid</label>
          <select className="w-full" value={paymentKind} onChange={(event) => setPaymentKind(event.target.value)}>
            {bookingSource === 'lgu' || bookingSource === 'company' ? <option value="invoice">Invoice or PO</option> : <option value="ota_prepaid">OTA prepaid</option>}
            <option value="bank_transfer">Bank transfer</option>
          </select>
        </div>
      ) : null}
      {(DIRECT_BOOKING_SOURCES as readonly string[]).includes(bookingSource) ? (
        <div className="space-y-2">
          <label>How it was paid</label>
          <select className="w-full" value={paymentKind === 'bank_transfer' ? 'bank_transfer' : 'desk_cash'} onChange={(event) => setPaymentKind(event.target.value)}>
            <option value="desk_cash">Cash at the desk</option>
            <option value="bank_transfer">Bank transfer</option>
          </select>
        </div>
      ) : null}
      {paymentKind === 'ota_prepaid' && bookingSource !== 'walk_in' ? (
        <div className="space-y-2">
          <label>OTA name</label>
          <input className="w-full" value={otaName} onChange={(event) => setOtaName(event.target.value)} />
        </div>
      ) : null}
      {(bookingSource !== 'walk_in' && ['booking_dot_com', 'trip_dot_com', 'agoda', 'expedia', 'lgu', 'company'].includes(bookingSource)) || (directBooking && paymentKind === 'bank_transfer') ? (
        <div className="space-y-2">
          <label>{paymentKind === 'invoice' ? 'Invoice or PO number' : 'Reference number'}</label>
          <input className="w-full" value={paymentReference} onChange={(event) => setPaymentReference(event.target.value)} />
        </div>
      ) : null}
      {billLater ? (
        <div className="space-y-2">
          <label>Deposit</label>
          <p className="rounded-md bg-slate-50 px-3 py-2 text-sm">No deposit. The stay is billed later and still holds the room. No proof file.</p>
        </div>
      ) : (
        <div className="space-y-2">
          <label>{bookingSource === 'walk_in' ? 'Amount paid at the desk' : fullPrepaid ? 'Amount the OTA collected' : 'Payment amount'}</label>
          <input name="desk_payment" type="number" min="0" step="0.01" max={datesReady ? stayTotal || undefined : undefined} value={fullPrepaid && datesReady ? String(stayTotal || '') : deskPayment} onChange={(event) => setDeskPayment(event.target.value)} readOnly={fullPrepaid} className="w-full" />
          <p className="text-sm text-slate-600">
            {fullPrepaid
              ? 'The OTA collects the full stay. Enter the OTA reference. No proof file and no 50% deposit.'
              : datesReady
                ? `Must cover the down payment of ${currency(downpayment, hotel.default_currency)} and cannot exceed the stay total. The room is held only after this payment is saved.`
                : previewPendingLabel}
          </p>
        </div>
      )}
      <div className="space-y-2">
        <label>Surcharge label</label>
        <input name="surcharge_label" placeholder="Extra bed, early check-in, pet fee" className="w-full" />
      </div>
      <div className="space-y-2">
        <label>Surcharge amount</label>
        <input name="surcharge_amount" type="number" min="0" step="0.01" value={surcharge} onChange={(event) => setSurcharge(event.target.value)} className="w-full" />
      </div>
      {hotel.downpayment_type === 'manual' ? (
        <div className="space-y-2 lg:col-span-2">
          <label>Manual down payment required</label>
          <input name="manual_downpayment_amount" type="number" min="0" step="0.01" value={manualDownpayment} onChange={(event) => setManualDownpayment(event.target.value)} className="w-full" />
        </div>
      ) : null}
      <div className="space-y-2 lg:col-span-2">
        <label>Notes</label>
        <textarea name="notes" rows={3} className="w-full" />
      </div>

      <div className="rounded-xl bg-slate-50 p-4 lg:col-span-2">
        <div className="grid gap-3 md:grid-cols-4">
          <div><p className="text-xs text-slate-500">Nights</p><p className="font-bold">{datesReady ? nights : '—'}</p></div>
          <div><p className="text-xs text-slate-500">{roomAmountLabel(Boolean((datesReady ? quote : policyQuote)?.breakfastIncluded))}</p><p className="font-bold">{datesReady ? currency(quote?.roomTotal || 0, hotel.default_currency) : '—'}</p></div>
          <div><p className="text-xs text-slate-500">Extra bed</p><p className="font-bold">{datesReady ? (quote?.extraBedLine || 'No extra bed') : '—'}</p></div>
          <div><p className="text-xs text-slate-500">Stay total</p><p className="font-bold">{datesReady ? currency(stayTotal, hotel.default_currency) : '—'}</p></div>
          <div><p className="text-xs text-slate-500">Required down payment</p><p className="font-bold">{datesReady ? currency(downpayment, hotel.default_currency) : '—'}</p></div>
        </div>
        {!datesReady ? <p className="mt-3 text-sm text-slate-600">{previewPendingLabel}</p> : null}
        <p className="mt-3 text-xs text-slate-500">Down payment rule: {downpaymentLabel(hotel.downpayment_type)}. Walk-ins, direct bookings, and bank transfers need at least half. Booking.com, Trip.com, Agoda, and Expedia are prepaid in full. Front desk can save an LGU or company stay to be billed, with an invoice or PO and no deposit.</p>
      </div>

      <div className="lg:col-span-2">
        <button className="btn-primary" disabled={loading || !['walk_in', 'booking_dot_com', 'trip_dot_com', 'agoda', 'expedia', 'lgu', 'company', ...DIRECT_BOOKING_SOURCES].includes(bookingSource)} type="submit">{loading ? 'Saving...' : billLater ? 'Save to be billed' : 'Save with payment'}</button>
        {offlineDraft ? (
          <button className="btn-secondary ml-2" disabled={loading} type="button" onClick={() => void saveOfflineDraft()}>
            Save offline draft
          </button>
        ) : null}
      </div>
    </form>
  );
}
