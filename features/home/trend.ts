import type { DailyBalanceDto } from "@/types/analytics";

export type TrendPoint = { x: number; y: number };
export type Trend = { points: TrendPoint[]; line: string; area: string; length: number; /** Hauteur du zéro, si le solde passe dessous. */ zero: number | null };

/** Il faut quelques jours pour parler d'une évolution. */
export const MIN_DAYS = 3;

/** Place les soldes dans un cadre. `pad` garde la place du point et de l'épaisseur du trait. */
export function trendOf(days: DailyBalanceDto[], width: number, height: number, pad: number): Trend {
  const values = days.map(({ balance }) => balance);
  // Zéro fait partie de l'échelle : une petite variation ne ressemble pas à une chute.
  const top = Math.max(0, ...values);
  const bottom = Math.min(0, ...values);
  const span = top - bottom || 1;
  const toY = (value: number) => pad + ((top - value) / span) * (height - 2 * pad);
  const step = days.length > 1 ? (width - 2 * pad) / (days.length - 1) : 0;

  const points = values.map((value, i) => ({ x: pad + i * step, y: toY(value) }));
  const line = points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const length = points.reduce((sum, { x, y }, i) => (i ? sum + Math.hypot(x - points[i - 1].x, y - points[i - 1].y) : 0), 0);
  const base = toY(0).toFixed(1);
  const area = points.length ? `${line}L${points[points.length - 1].x.toFixed(1)} ${base}L${points[0].x.toFixed(1)} ${base}Z` : "";
  return { points, line, area, length, zero: bottom < 0 ? toY(0) : null };
}

/** Le jour le plus proche du doigt. */
export function nearestDay(x: number, width: number, pad: number, count: number) {
  "worklet";
  const share = (x - pad) / (width - 2 * pad);
  return Math.max(0, Math.min(count - 1, Math.round(share * (count - 1))));
}
