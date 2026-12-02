'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Payment } from '@/types/app';
import { cardSettlementNet, guestCardCharge } from '@/lib/card-fees';
import { currency } from '@/lib/money';
import { PAYMENT_OVER_OWED, amountReservedByPayments } from '@/lib/payment-cap';
import { paymentMethodLabel } from '@/lib/payment-method-label';
import { queueOfflineItem } from '@/lib/offline/db';
import { PaymentStatusBadge } from './StatusBadge';
import { hasProofFile, isSentinelProofPath, proofFileRequired, validatePaymentProofInput } from '@/lib/payment-proof';

type PaymentWithUrl = Payment & { proof_url?: string | null };
const maxOfflineProofSize = 10 * 1024 * 1024;

export type PaymentPanelCopy = {
  leadCash: string;
  leadOther: string;
  notes: string;
  proof: string;
  optional: string;
  noPhoto: string;
  submit: string;
  submitCash: string;
};

const defaultCopy: PaymentPanelCopy = {
  leadCash: 'Write a note. A photo is optional for cash. The booking stays tentative until a manager confirms the payment.',
  leadOther: 'A note and a payment proof are required. The booking remains tentative until payment is confirmed.',
  notes: 'Payment information / notes',
  proof: 'Payment proof',
  optional: 'optional',
  noPhoto: 'No photo',
  submit: 'Submit proof',
  submitCash: 'Submit payment'
};

export function PaymentPanel({
  reservationId,
  payments,
  currencyCode = 'PHP',
  canConfirm,
  cardSurchargePercent = 3,
  cardMdrPercent = 3.5,
  stayTotal,
  toBeBilled = false,
  heading = 'Record payment',
  copy = defaultCopy
}: {
  reservationId: string;
  payments: PaymentWithUrl[];
  currencyCode?: string;
  canConfirm: boolean;
  cardSurchargePercent?: number;
  cardMdrPercent?: number;
  stayTotal?: number;
  toBeBilled?: boolean;
  heading?: string;
  copy?: PaymentPanelCopy;
}) {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('cash');
  const [offlineDraft, setOfflineDraft] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);
  const confirmedTotal = payments.filter((payment) => payment.status === 'confirmed').reduce((sum, payment) => sum + Number(payment.amount), 0);
  const remaining = stayTotal == null ? null : Math.max(0, Math.round((Number(stayTotal) - amountReservedByPayments(payments)) * 100) / 100);

  async function uploadPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const paying = method === 'card' ? guestCardCharge(Number(amount || 0), cardSurchargePercent) : Number(amount || 0);
    if (remaining != null && paying > remaining + 0.001) {
      setMessage(PAYMENT_OVER_OWED);
      return;
    }

    const formPreview = new FormData(formElement);
    const proofCheck = validatePaymentProofInput({
      method,
      paymentDetails: String(formPreview.get('payment_details') || ''),
      hasProof: hasProofFile(formPreview.get('proof') as File | null)
    });
    if (!proofCheck.ok) {
      setMessage(proofCheck.error);
      return;
    }

    setMessage('');
    setLoading(true);

    try {
      const form = new FormData(formElement);
      form.set('reservation_id', reservationId);
      if (method === 'card') {
        const base = Number(amount || 0);
        const guestPays = guestCardCharge(base, cardSurchargePercent);
        form.set('base_amount', String(base));
        form.set('amount', String(guestPays));
        const details = String(form.get('payment_details') || '');
        form.set('payment_details', `${details}\nCard surcharge ${cardSurchargePercent}% on ${base.toFixed(2)} recorded as ${guestPays.toFixed(2)}.`.trim());
      }

      const response = await fetch('/api/payments', {
        method: 'POST',
        body: form
      });

      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        setMessage(json.error || 'Payment upload failed');
        return;
      }

      formElement.reset();
      setAmount('');
      setMethod('cash');
      setMessage(json.notice || 'Payment proof submitted for confirmation. Dates are still not blocked until payment is confirmed.');
      router.refresh();
    } catch {
      const form = new FormData(formElement);
      form.set('reservation_id', reservationId);
      if (method === 'card') {
        const base = Number(amount || 0);
        form.set('base_amount', String(base));
        form.set('amount', String(guestCardCharge(base, cardSurchargePercent)));
      }
      setOfflineDraft(Object.fromEntries(form.entries()));
      setMessage('Network unavailable. You can save this proof locally and sync it later; it will still require staff confirmation online.');
    } finally {
      setLoading(false);
    }
  }

  async function saveOfflineDraft() {
    if (!offlineDraft) return;
    const proof = offlineDraft.proof;
    const offlineMethod = String(offlineDraft.method || method);
    const hasProof = hasProofFile(proof instanceof File ? proof : null);
    const proofCheck = validatePaymentProofInput({
      method: offlineMethod,
      paymentDetails: String(offlineDraft.payment_details || ''),
      hasProof
    });
    if (!proofCheck.ok) {
      setMessage(proofCheck.error);
      return;
    }
    if (hasProof && proof instanceof File && proof.size > maxOfflineProofSize) {
      setMessage('Payment proof is too large for offline storage. Maximum size is 10 MB.');
      return;
    }

    setLoading(true);
    try {
      await queueOfflineItem('payment_draft', {
        ...offlineDraft,
        ...(hasProof && proof instanceof File ? { proof, proofName: proof.name } : {})
      });
      setOfflineDraft(null);
      setMessage('Saved locally. Sync when internet returns. Offline payment drafts are submitted only; they are never auto-confirmed.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to save offline payment draft.');
    } finally {
      setLoading(false);
    }
  }

  async function rejectPayment(id: string) {
    const reason = window.prompt('Why is this payment rejected?');
    if (!reason || !reason.trim()) return;
    setMessage('Rejecting payment...');
    const response = await fetch(`/api/payments/${id}/reject`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason: reason.trim() })
    });
    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      setMessage(json.error || 'Payment rejection failed');
      return;
    }
    setMessage('Payment rejected. The stay was not changed, and no cash was posted.');
    router.refresh();
  }

  async function confirmPayment(id: string) {
    setMessage('Confirming payment...');
    const response = await fetch(`/api/payments/${id}/confirm`, { method: 'PATCH' });
    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      setMessage(json.error || 'Payment confirmation failed');
      return;
    }
    setMessage('Payment confirmed. If the down payment requirement is met, the booking is now secured and blocks the room dates. Use the email draft panel to send the confirmation email.');
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="card overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold">Payment proofs</h2>
          <p className="mt-1 text-sm text-slate-500">Confirmed total: {currency(confirmedTotal, currencyCode)}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Details</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Proof</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td className="px-5 py-3 font-semibold">{currency(payment.amount, currencyCode)}</td>
                  <td className="px-5 py-3 text-slate-600">{paymentMethodLabel(payment.method)}</td>
                  <td className="px-5 py-3 text-slate-600">
                    <div className="max-w-xs truncate" title={payment.payment_details}>{payment.payment_details}</div>
                    {payment.payment_reference ? <div className="text-xs text-slate-400">Ref: {payment.payment_reference}</div> : null}
                  </td>
                  <td className="px-5 py-3"><PaymentStatusBadge status={payment.status} /></td>
                  <td className="px-5 py-3">
                    {payment.proof_url ? (
                      <a href={payment.proof_url} target="_blank" className="text-sm font-semibold text-slate-900 underline">View proof</a>
                    ) : (
                      <span className="text-slate-500">{isSentinelProofPath(payment.proof_path) || !payment.proof_path ? copy.noPhoto : 'Unavailable'}</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {payment.status === 'submitted' && canConfirm ? (
                      <div className="flex flex-wrap gap-2">
                        <button className="btn-primary" type="button" onClick={() => void confirmPayment(payment.id)}>Confirm</button>
                        <button className="btn-secondary" type="button" onClick={() => void rejectPayment(payment.id)}>Reject</button>
                        <a className="btn-secondary print-hidden" href={`/print/payments/${payment.id}/receipt`}>Print Submission</a>
                      </div>
                    ) : (
                      <a className="btn-secondary print-hidden" href={`/print/payments/${payment.id}/receipt`}>
                        {payment.status === 'confirmed' ? 'Print Payment Acknowledgement' : 'Print Payment Submission'}
                      </a>
                    )}
                  </td>
                </tr>
              ))}
              {!payments.length ? <tr><td colSpan={6} className="px-5 py-6 text-slate-500">No payment proofs uploaded yet.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>

      <section id="record-payment" className="card scroll-mt-24 p-5">
        <h2 className="text-lg font-bold">{heading}</h2>
        <p className="mt-1 text-sm text-slate-500">{proofFileRequired(method) ? copy.leadOther : copy.leadCash}</p>
        {message ? <div className="mt-4 rounded-lg bg-slate-100 px-3 py-2 text-sm">{message}</div> : null}
        <form onSubmit={uploadPayment} className="mt-4 space-y-4">
          <div className="space-y-2">
            <label>{method === 'card' ? 'Amount before card surcharge' : 'Amount'}</label>
            <input name="amount" type="number" min="1" step="0.01" required className="w-full" value={amount} onChange={(event) => setAmount(event.target.value)} />
            {remaining != null ? <p className="text-sm text-slate-600">Up to {currency(remaining, currencyCode)} is still owed, including payments waiting to be confirmed.{toBeBilled ? ' A to-be-billed invoice can be recorded up to that amount.' : ''}</p> : null}
            {remaining != null && (method === 'card' ? guestCardCharge(Number(amount || 0), cardSurchargePercent) : Number(amount || 0)) > remaining + 0.001 ? <p className="text-sm text-red-700">{PAYMENT_OVER_OWED}</p> : null}
            {method === 'card' ? (
              <p className="text-sm text-slate-600">
                This box is the amount before the surcharge. At {cardSurchargePercent}%, 2,250.00 is recorded as {currency(guestCardCharge(2250, cardSurchargePercent), currencyCode)}.
                {amount ? <> This payment records {currency(guestCardCharge(Number(amount || 0), cardSurchargePercent), currencyCode)}.</> : null}
                {' '}Bank net is about {currency(cardSettlementNet(guestCardCharge(Number(amount || 0), cardSurchargePercent), cardMdrPercent), currencyCode)} after {cardMdrPercent}% MDR.
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label>Payment method</label>
            <select name="method" className="w-full" value={method} onChange={(event) => setMethod(event.target.value)}>
              <option value="cash">Cash</option>
              <option value="gcash">GCash</option>
              <option value="maya">Maya</option>
              <option value="bank_transfer">Bank transfer</option>
              <option value="card">Card / Metrobank swiper</option>
              <option value="cheque">Cheque</option>
              <option value="online_gateway">Online payment gateway</option>
              <option value="booking_dot_com">Booking.com</option>
              <option value="trip_dot_com">Trip.com</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label>Payer name <span className="text-slate-400">{copy.optional}</span></label>
            <input name="payer_name" className="w-full" />
          </div>
          <div className="space-y-2">
            <label>Reference number <span className="text-slate-400">{copy.optional}</span></label>
            <input name="payment_reference" className="w-full" />
          </div>
          <div className="space-y-2">
            <label>{copy.notes}</label>
            <textarea name="payment_details" rows={3} required className="w-full" placeholder="Reference, sender, date/time paid, or cashier notes." />
          </div>
          <div className="space-y-2">
            <label>{copy.proof}{proofFileRequired(method) ? null : <> <span className="text-slate-400">{copy.optional}</span></>}</label>
            <input name="proof" type="file" accept="image/*,application/pdf" required={proofFileRequired(method)} className="w-full" />
          </div>
          <button className="btn-primary w-full" type="submit" disabled={loading}>{loading ? 'Uploading...' : proofFileRequired(method) ? copy.submit : copy.submitCash}</button>
          {offlineDraft ? (
            <button className="btn-secondary w-full" type="button" disabled={loading} onClick={() => void saveOfflineDraft()}>
              Save offline payment draft
            </button>
          ) : null}
        </form>
      </section>
    </div>
  );
}
