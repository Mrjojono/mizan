import type { GlobalScoreResponse, ScoreComponent, ScoreHistoryItem } from "@/types/analytics";
import { monthName, parseMonth } from "../../lib/dates.ts";

export type PartId = keyof GlobalScoreResponse["components"];
type Level = GlobalScoreResponse["interpretations"][PartId]["level"];

/** Les mots de chaque poids. `plural` accorde le verbe. */
export const PARTS: Record<PartId, { name: string; owned: string; plural: boolean; about: string }> = {
  C1_expenses: { name: "Dépenses", owned: "Vos dépenses", plural: true, about: "La part de vos revenus qui sort" },
  C2_debt: { name: "Endettement", owned: "Votre endettement", plural: false, about: "Le poids de vos crédits" },
  C3_savings: { name: "Épargne", owned: "Votre épargne", plural: false, about: "Ce que vous gardez, et à quel rythme" },
  C4_stability: { name: "Stabilité", owned: "Votre stabilité", plural: false, about: "La régularité de vos revenus" },
};
export const isPartId = (id: string): id is PartId => id in PARTS;

const LEVELS: Record<Level, string> = {
  CRITIQUE: "À redresser",
  FAIBLE: "À renforcer",
  MOYEN: "En progrès",
  BON: "Solide",
  EXCELLENT: "Très solide",
};
export const levelText = (level: string) => LEVELS[level as Level] ?? "";
export const levelTone = (level: string) =>
  level === "CRITIQUE" ? "critical" : level === "FAIBLE" ? "weak" : "good";

/** Points gagnés et points possibles. Le serveur donne un poids de 0,25 ou de 25. */
export function pointsOf({ score, weight }: ScoreComponent) {
  const max = weight <= 1 ? weight * 100 : weight;
  return { points: (score * max) / 100, max };
}

const oneDecimal = (value: number) => String(Math.round(value * 10) / 10).replace(".", ",");
/** « 16,3 points sur 25 » */
export const pointsText = ({ points, max }: { points: number; max: number }) =>
  `${oneDecimal(points)}\u00A0point${points >= 2 ? "s" : ""} sur\u00A0${oneDecimal(max)}`;

export type Part = { id: PartId; points: number; max: number; level: string; message: string; tips: string[] };

/** Les quatre poids, du plus solide au plus fragile. */
export function partsOf(data: GlobalScoreResponse): Part[] {
  return (Object.keys(data.components) as PartId[])
    .filter(isPartId)
    .map((id) => {
      const said = data.interpretations?.[id];
      const level = said?.level ?? "";
      return { id, ...pointsOf(data.components[id]), level, message: said?.message ?? "", tips: said?.priorities ?? [] };
    })
    .sort((a, b) => b.points / b.max - a.points / a.max);
}

/** Une phrase sur ce qui pèse le plus. */
export function summaryOf(parts: Part[]) {
  const weakest = parts.at(-1);
  if (!weakest || levelTone(weakest.level) === "good") return "Vos quatre poids tiennent bien ensemble.";
  const { owned, plural } = PARTS[weakest.id];
  return `${owned} ${plural ? "tirent" : "tire"} votre score vers le bas.`;
}

/** Positif : le panier pèse plus lourd que la tirelire. À 50 points, la balance est droite. */
export const tiltFromScore = (score: number) => ((50 - Math.max(0, Math.min(100, score))) / 50) * 9;

/** « 9 points de moins qu’en janvier ». null sans mois plus ancien à comparer. */
export function changeSince(history: ScoreHistoryItem[], score: number) {
  const first = history[0];
  const month = parseMonth(first?.month);
  if (!first || !month || history.length < 2) return null;
  const gap = Math.round(score - first.score);
  const when = `en\u00A0${monthName(month.month)}`;
  if (gap === 0) return `Comme ${when}`;
  return `${Math.abs(gap)} de ${gap > 0 ? "plus" : "moins"} qu’${when}`;
}
