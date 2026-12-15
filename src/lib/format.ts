/**
 * Formats a Colombian peso amount the way the brand writes it: "$35.000".
 * Items without a fixed price (0) are quoted over WhatsApp instead.
 */
export function formatCOP(amount: number): string {
  if (!Number.isFinite(amount)) return "Por cotizar";
  const rounded = Math.round(amount);
  if (rounded <= 0) return "Por cotizar";
  return "$" + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
