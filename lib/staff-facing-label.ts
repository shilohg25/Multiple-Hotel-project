/** Strip a trailing payment UUID so staff-facing lines show a name, not a 36-character id. */

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const HEX8 = /^[0-9A-Fa-f]{8}$/;
const BARE_UUID = new RegExp(`^${UUID.source}$`, 'i');
const TRAILING_UUID_PAREN = new RegExp(`\\s*\\(\\s*${UUID.source}\\s*\\)\\s*$`, 'i');

function text(value: string | null | undefined): string {
  return (value || '').trim();
}

/**
 * Remove only a trailing " (<full UUID>)" that confirm_submitted_payment
 * (and the old TypeScript writer) append to a ledger description, or a
 * label that is only a UUID / 8-hex chunk so the caller can show a fallback.
 * Staff notes such as "ref (D6000000)" or a mid-sentence UUID stay as written.
 */
export function withoutRecordId(value: string | null | undefined): string {
  let label = text(value);
  if (!label) return '';
  label = label.replace(TRAILING_UUID_PAREN, '').trim();
  if (!label || BARE_UUID.test(label) || HEX8.test(label)) return '';
  return label;
}

/**
 * Ledger / cash-sheet description for staff screens.
 * Keeps the guest wording, drops a trailing record UUID, and uses the same
 * plain fallback the row already used when the text is only an id.
 */
export function staffLedgerDescription(
  description: string | null | undefined,
  fallback: string
): string {
  return withoutRecordId(description) || fallback;
}

/** Guest wording on a newly written confirmed-payment ledger row (no record id). */
export function confirmedPaymentDescription(guestName?: string | null): string {
  return `Confirmed payment for ${text(guestName) || 'guest'}`;
}
