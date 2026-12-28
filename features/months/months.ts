import type { YearMonth } from "../../lib/dates.ts";

export type MonthFlow = { month: YearMonth; moneyIn: number; moneyOut: number };

export const hasFlow = ({ moneyIn, moneyOut }: MonthFlow) => moneyIn + moneyOut > 0;

/** Hauteur de chaque barre, entre 0 et 1, sur une échelle commune aux six mois. */
export function heights(flows: MonthFlow[]) {
  const top = Math.max(1, ...flows.flatMap(({ moneyIn, moneyOut }) => [moneyIn, moneyOut]));
  return flows.map(({ moneyIn, moneyOut }) => ({ moneyIn: moneyIn / top, moneyOut: moneyOut / top }));
}

const LOW = 0.7;

/**
 * Mois où il est entré nettement moins que d'habitude : ce qui manque, sinon null.
 * Le mois en cours n'est jamais jugé, il n'est pas fini.
 */
export function shortOfUsual(flows: MonthFlow[], index: number): number | null {
  const past = flows.slice(0, -1);
  if (index >= past.length || !hasFlow(flows[index])) return null;
  const others = past.filter((flow, i) => i !== index && flow.moneyIn > 0);
  if (others.length < 2) return null;
  const usual = others.reduce((sum, flow) => sum + flow.moneyIn, 0) / others.length;
  return flows[index].moneyIn < usual * LOW ? usual - flows[index].moneyIn : null;
}
