import { useMonthTotals } from "@/features/sources/hooks/useMonthTotals";
import { currentMonth } from "@/lib/dates";
import { useExpensesCategories, useExpensesRecurring } from "@/queries/useAnalysis";
import { buildQuestions, dayNumber } from "../questions";

/** Les questions du jour, calculées dans le téléphone à partir des chiffres déjà affichés ailleurs. */
export function useChallengeQuestions() {
  const categories = useExpensesCategories(currentMonth());
  const charges = useExpensesRecurring();
  const { totals, isLoading } = useMonthTotals();

  const data = {
    categories: categories.data?.categories ?? [],
    charges: (charges.data?.recurringExpenses ?? []).map((item) => ({
      name: item.description,
      category: item.category,
      amount: item.averageAmount,
      frequency: item.frequency,
    })),
    income: totals?.moneyIn ?? 0,
  };
  return {
    questions: buildQuestions(data, dayNumber(new Date())),
    isLoading: isLoading || categories.isLoading || charges.isLoading,
  };
}
