/** Strip raw record ids so staff-facing lines show a name, not a 36-character UUID. */

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const HEX8 = /^[0-9A-Fa-f]{8}$/;

function text(value: string | null | undefined): string {
  return (value || '').trim();
}

/** Remove a UUID or a lone 8-hex record chunk from a staff-facing label. */
export function withoutRecordId(value: string | null | undefined): string {
  let label = text(value);
  if (!label) return '';
  label = label.replace(new RegExp(`\\(\\s*${UUID.source}\\s*\\)`, 'gi'), '');
  label = label.replace(new RegExp(`\\(\\s*[0-9A-Fa-f]{8}\\s*\\)`, 'g'), '');
  label = label.replace(new RegExp(UUID.source, 'gi'), '');
  label = label.replace(/\s+/g, ' ').trim();
  if (!label || HEX8.test(label)) return '';
  return label;
}

/**
 * Ledger / cash-sheet description for staff screens.
 * Keeps the guest wording, drops any trailing record id, and uses the same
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
