import { addMonths, currentMonth } from "@/lib/dates";
import { isNotFound } from "@/lib/errors";
import { useOverviews } from "@/queries/useAnalysis";
import type { MonthFlow } from "../months";

const COUNT = 6;

/** Les six derniers mois, du plus ancien au mois en cours. */
export function useMonthFlows() {
  const now = currentMonth();
  const months = Array.from({ length: COUNT }, (_, i) => addMonths(now, i - COUNT + 1));
  const results = useOverviews(months);

  const flows: MonthFlow[] = months.map((month, i) => {
    const cash = results[i].data?.cashFlow;
    return { month, moneyIn: cash?.totalCredits.amount ?? 0, moneyOut: cash?.totalDebits.amount ?? 0 };
  });
  return {
    flows,
    sources: results.map(({ data }) => data?.revenueSources?.source ?? []),
    isLoading: results.some((result) => result.isLoading),
    // Un « 404 » veut dire « rien ce mois-là », pas une panne.
    failed: results.some((result) => result.error && !isNotFound(result.error)),
    retry: () => results.forEach((result) => void result.refetch()),
  };
}
