/** « 1250000 » devient « 1 250 000 », avec des espaces insécables. */
export function groupDigits(value: number) {
  "worklet";
  const n = Math.round(value);
  const digits = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${n < 0 ? "−" : ""}${digits}`;
}

/** « 1 250 000 F » */
export function formatFcfa(value: number) {
  "worklet";
  return `${groupDigits(value)}\u00A0F`;
}

/** Garde les chiffres d'une saisie. null si elle est vide. */
export function parseAmount(text: string) {
  const digits = text.replace(/\D/g, "").slice(0, 10);
  return digits ? Number(digits) : null;
}
