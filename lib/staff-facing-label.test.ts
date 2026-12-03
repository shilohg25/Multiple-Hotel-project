import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { confirmedPaymentLedgerRow } from './confirmed-payment-ledger.ts';
import {
  confirmedPaymentDescription,
  staffLedgerDescription,
  withoutRecordId
} from './staff-facing-label.ts';

describe('withoutRecordId', () => {
  it('drops a parenthetical payment UUID next to the guest name', () => {
    assert.equal(
      withoutRecordId('Confirmed payment for TEST- Walkin Wendy (7f540468-24c7-46ae-94d0-61c77a73c665)'),
      'Confirmed payment for TEST- Walkin Wendy'
    );
    assert.equal(
      withoutRecordId('Confirmed payment for TEST- Dan Online (d7000000-0000-4000-8000-000000000004)'),
      'Confirmed payment for TEST- Dan Online'
    );
  });

  it('drops a bare UUID or a lone 8-hex record chunk', () => {
    assert.equal(withoutRecordId('7f540468-24c7-46ae-94d0-61c77a73c665'), '');
    assert.equal(withoutRecordId('77A233EE'), '');
    assert.equal(withoutRecordId('D6000000'), '');
  });

  it('keeps staff notes that are not a trailing payment UUID', () => {
    assert.equal(withoutRecordId('ref (D6000000)'), 'ref (D6000000)');
    assert.equal(withoutRecordId('Guest (D6000000)'), 'Guest (D6000000)');
    assert.equal(withoutRecordId('Room (20261130)'), 'Room (20261130)');
    assert.equal(withoutRecordId('Room (Annex)'), 'Room (Annex)');
    assert.equal(withoutRecordId('ref D6000000'), 'ref D6000000');
  });

  it('keeps a mid-sentence UUID', () => {
    assert.equal(
      withoutRecordId('Follow up on 7f540468-24c7-46ae-94d0-61c77a73c665 with the bank'),
      'Follow up on 7f540468-24c7-46ae-94d0-61c77a73c665 with the bank'
    );
  });

  it('still drops a trailing UUID when whitespace follows the paren', () => {
    assert.equal(
      withoutRecordId('Confirmed payment for TEST- Walkin Wendy (7f540468-24c7-46ae-94d0-61c77a73c665)  '),
      'Confirmed payment for TEST- Walkin Wendy'
    );
  });

  it('leaves ordinary ledger notes and names alone', () => {
    assert.equal(withoutRecordId('TEST- Ben In-House balance'), 'TEST- Ben In-House balance');
    assert.equal(withoutRecordId('TEST- café walk-in sales'), 'TEST- café walk-in sales');
    assert.equal(withoutRecordId('TEST- Cora Departure down payment'), 'TEST- Cora Departure down payment');
  });
});

describe('staffLedgerDescription', () => {
  it('keeps the guest line and uses the existing fallback when only an id is present', () => {
    assert.equal(
      staffLedgerDescription(
        'Confirmed payment for TEST- Walkin Wendy (7f540468-24c7-46ae-94d0-61c77a73c665)',
        'Room payment'
      ),
      'Confirmed payment for TEST- Walkin Wendy'
    );
    assert.equal(staffLedgerDescription('d7000000-0000-4000-8000-000000000004', 'Room payment'), 'Room payment');
    assert.equal(staffLedgerDescription('77A233EE', '-'), '-');
    assert.equal(staffLedgerDescription('  ', 'Room payment'), 'Room payment');
    assert.equal(staffLedgerDescription(null, '-'), '-');
  });
});

describe('confirmedPaymentDescription', () => {
  it('writes the guest name and never includes a payment or stay id', () => {
    const line = confirmedPaymentDescription('TEST- Walkin Wendy');
    assert.equal(line, 'Confirmed payment for TEST- Walkin Wendy');
    assert.equal(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(line), false);
    assert.equal(confirmedPaymentDescription('  '), 'Confirmed payment for guest');
    assert.equal(confirmedPaymentDescription(null), 'Confirmed payment for guest');
  });
});

describe('confirmedPaymentLedgerRow', () => {
  it('stores the guest line without the payment id', () => {
    const row = confirmedPaymentLedgerRow({
      hotelId: 'hotel',
      reservationId: 'stay',
      paymentId: '7f540468-24c7-46ae-94d0-61c77a73c665',
      amount: 1500,
      method: 'cash',
      guestName: 'TEST- Walkin Wendy',
      entryDate: '2026-11-30'
    });
    assert.equal(row.description, 'Confirmed payment for TEST- Walkin Wendy');
    assert.equal(row.reservation_id, 'stay');
    assert.equal(row.amount, 1500);
    assert.equal(String(row.description).includes('7f540468'), false);
  });
});
