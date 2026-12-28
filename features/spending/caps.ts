import { formatFcfa } from "../../lib/money.ts";

/** Part du plafond à partir de laquelle on prévient. */
export const WARN_AT = 0.8;
const ROUND = 1000;
const WEEKS = 4;

const rounded = (value: number) => Math.round(value / ROUND) * ROUND;

/** Où en est une catégorie par rapport à son plafond. `alert` : 80 % ou plus. */
export function capState(spent: number, cap: number) {
  const left = cap - spent;
  const alert = spent >= cap * WARN_AT;
  if (left < 0) return { alert, text: `${formatFcfa(-left)} au-dessus du plafond` };
  if (left === 0) return { alert, text: "Plafond atteint" };
  return { alert, text: `Il reste ${formatFcfa(left)} sur ${formatFcfa(cap)}` };
}

/** Trois plafonds plus bas que la dépense habituelle, sans doublon ni zéro. */
export const suggestedCaps = (usual: number) =>
  [...new Set([0.9, 0.8, 0.7].map((part) => rounded(usual * part)))].filter((value) => value > 0 && value < usual);

/** Ce que le plafond change : « 12 500 F de moins par mois, soit environ 3 000 F par semaine ». */
export function capEffect(usual: number, cap: number) {
  const saved = usual - cap;
  if (saved <= 0) return "C’est autant ou plus que d’habitude. Ce plafond ne vous fera rien garder de plus.";
  const weekly = rounded(saved / WEEKS);
  const perWeek = weekly > 0 ? `, soit environ ${formatFcfa(weekly)} par semaine` : "";
  return `${formatFcfa(saved)} de moins que d’habitude${perWeek}.`;
}
