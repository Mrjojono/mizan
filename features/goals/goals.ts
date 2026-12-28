import type { SavingGoal } from "@/services/savings";
import { addMonths, monthsBetween, parseMonth, type YearMonth } from "../../lib/dates.ts";

const STEP = 500;

export type Goal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  deadline: YearMonth | null;
  /** À mettre de côté chaque mois. 0 si l'objectif est atteint ou sans rythme. */
  monthly: number;
};

/** Somme à garder chaque mois pour être prêt à temps, arrondie aux 500 F du dessus. */
export function monthlyFor(remaining: number, now: YearMonth, deadline: YearMonth) {
  if (remaining <= 0) return 0;
  const months = Math.max(1, monthsBetween(now, deadline));
  return Math.ceil(remaining / months / STEP) * STEP;
}

/** Avec une date, le rythme se calcule : il reste juste quand on verse plus ou moins que prévu. */
export function toGoal(raw: SavingGoal, now: YearMonth): Goal {
  const deadline = parseMonth(raw.deadline);
  const remaining = Math.max(0, raw.targetAmount - raw.currentAmount);
  const typed = remaining > 0 ? (raw.monthlyContribution ?? 0) : 0;
  return {
    id: raw.id,
    name: raw.title || raw.label || "Objectif",
    target: raw.targetAmount,
    saved: raw.currentAmount,
    deadline,
    monthly: deadline ? monthlyFor(remaining, now, deadline) : typed,
  };
}

export const isReached = (goal: Goal) => goal.saved >= goal.target;
export const shareOf = (goal: Goal) => (goal.target > 0 ? Math.min(1, goal.saved / goal.target) : 0);
/** Arrondi vers le bas : 100 % seulement quand c'est vraiment fini. */
export const percentOf = (goal: Goal) => Math.floor(shareOf(goal) * 100);

export const isLate = (goal: Goal, now: YearMonth) =>
  !isReached(goal) && goal.deadline !== null && monthsBetween(now, goal.deadline) < 0;

/** Mois où l'objectif sera prêt. null si rien ne permet de le dire. */
export function readyOn(goal: Goal, now: YearMonth): YearMonth | null {
  if (isReached(goal)) return null;
  if (goal.deadline) return goal.deadline;
  if (goal.monthly <= 0) return null;
  return addMonths(now, Math.ceil((goal.target - goal.saved) / goal.monthly));
}

export const totalMonthly = (goals: Goal[]) => goals.reduce((sum, goal) => sum + goal.monthly, 0);
export const totalSaved = (goals: Goal[]) => goals.reduce((sum, goal) => sum + goal.saved, 0);

/** Montants proposés pour un versement : le rythme, la moitié, puis ce qui manque. */
export function suggestedDeposits(goal: Goal) {
  const remaining = Math.max(0, goal.target - goal.saved);
  const half = Math.ceil(goal.monthly / 2 / STEP) * STEP;
  const amounts = [half, goal.monthly, remaining].filter((amount) => amount > 0 && amount <= remaining);
  return [...new Set(amounts)].sort((a, b) => a - b);
}
