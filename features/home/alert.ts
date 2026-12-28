import { dayLabel } from "../../lib/dates.ts";
import { formatFcfa } from "../../lib/money.ts";
import { firstShortfall, type ForecastStep } from "./forecast.ts";

/** Ce qui attend le solde, en une phrase. null si rien ne presse. */
export function alertOf(balance: number, steps: ForecastStep[]) {
  if (balance < 0) {
    const coming = steps.reduce((total, step) => total + step.amount, 0);
    return coming > 0 ? `Déjà à découvert, et ${formatFcfa(coming)} vont encore partir` : null;
  }
  const short = firstShortfall(balance, steps);
  return short && `Il manquera ${formatFcfa(-short.balance)} le ${dayLabel(short.date)}`;
}

/** Titre du calcul, même quand il n'y a pas d'alerte. */
export function forecastTitle(balance: number | null, steps: ForecastStep[]) {
  if (balance === null) return "Votre solde n’est pas encore connu";
  const alert = alertOf(balance, steps);
  if (alert) return alert;
  return balance < 0 ? `Vous êtes à découvert de ${formatFcfa(-balance)}` : "Vos prochains prélèvements passent";
}
