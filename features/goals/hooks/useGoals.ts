import { currentMonth } from "@/lib/dates";
import { useSavingsGoals } from "@/queries/useSavings";
import { isReached, toGoal, totalMonthly, totalSaved } from "../goals";

/** Objectifs, ceux en cours d'abord. */
export function useGoals() {
  const { data, isLoading, error, refetch } = useSavingsGoals();
  const goals = (data ?? [])
    .map((raw) => toGoal(raw, currentMonth()))
    .sort((a, b) => Number(isReached(a)) - Number(isReached(b)));
  return { goals, monthly: totalMonthly(goals), saved: totalSaved(goals), isLoading, error, refetch };
}

export function useGoal(id: string) {
  const { goals, monthly, isLoading } = useGoals();
  const goal = goals.find((item) => item.id === id);
  return { goal, othersMonthly: monthly - (goal?.monthly ?? 0), isLoading };
}
