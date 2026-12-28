import { categoryOf } from "@/components/money/categories";
import type { Detail } from "@/components/ui/DetailSheet";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import type { RecurringExpenseItemDto } from "@/types/analytics";

const FREQUENCIES: Record<string, { label: string; perYear: number }> = {
  DAILY: { label: "Chaque jour", perYear: 365 },
  WEEKLY: { label: "Chaque semaine", perYear: 52 },
  MONTHLY: { label: "Chaque mois", perYear: 12 },
  YEARLY: { label: "Chaque année", perYear: 1 },
};
const rhythmOf = (frequency: string) => FREQUENCIES[frequency.toUpperCase()];

function nextDate(item: RecurringExpenseItemDto) {
  const date = new Date(item.nextExpectedDate);
  return Number.isNaN(date.getTime()) ? null : dayLabel(date);
}

/** « Prochain le 5 juillet ». Le rythme n'est dit que s'il n'est pas mensuel. */
export function chargeText(item: RecurringExpenseItemDto) {
  const often = rhythmOf(item.frequency)?.label ?? "Régulier";
  const next = nextDate(item);
  if (!next) return often;
  return item.frequency.toUpperCase() === "MONTHLY" ? `Prochain le ${next}` : `${often}, prochain le ${next}`;
}

/** Ce qu'une charge pèse vraiment : son rythme, sa prochaine date et son coût sur un an. */
export function chargeDetail(item: RecurringExpenseItemDto): Detail {
  const rhythm = rhythmOf(item.frequency);
  const next = nextDate(item);
  return {
    title: item.description,
    text: categoryOf(item.category).label,
    amount: formatFcfa(item.averageAmount),
    rows: [
      { label: "Rythme", value: rhythm?.label ?? "Régulier" },
      ...(next ? [{ label: "Prochain prélèvement", value: next }] : []),
      ...(item.occurrences > 0 ? [{ label: "Déjà repéré", value: `${item.occurrences} fois` }] : []),
      ...(rhythm && rhythm.perYear > 1
        ? [{ label: "Sur un an, environ", value: formatFcfa(item.averageAmount * rhythm.perYear) }]
        : []),
    ],
  };
}
