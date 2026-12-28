import { useState } from "react";
import { addMonths, currentMonth, lastDayOf, type YearMonth } from "@/lib/dates";
import { getErrorMessage } from "@/lib/errors";
import { haptic } from "@/motion";
import { useCreateSavingsGoal, useUpdateSavingsGoal } from "@/queries/useSavings";
import { monthlyFor, readyOn, type Goal } from "../goals";

const DEFAULT_MONTHS = 6;

/** Champs d'un objectif, nouveau ou existant, et leur envoi. */
export function useSaveGoal({ name, goal, onSaved }: { name: string; goal?: Goal; onSaved: () => void }) {
  const now = currentMonth();
  const [title, setTitle] = useState(name);
  const [target, setTarget] = useState(goal?.target ?? null);
  // Sans date choisie, on propose le mois déjà annoncé sur l'écran de l'objectif.
  const [deadline, setDeadline] = useState<YearMonth>(
    goal?.deadline ?? (goal && readyOn(goal, now)) ?? addMonths(now, DEFAULT_MONTHS),
  );
  const [checked, setChecked] = useState(false);
  const create = useCreateSavingsGoal();
  const update = useUpdateSavingsGoal();
  const request = goal ? update : create;

  const saved = goal?.saved ?? 0;
  const monthly = monthlyFor((target ?? 0) - saved, now, deadline);

  const save = () => {
    setChecked(true);
    if (!target || !title.trim()) return haptic.error();
    const data = { title: title.trim(), targetAmount: target, deadline: lastDayOf(deadline) };
    const done = {
      onSuccess: () => {
        haptic.success();
        onSaved();
      },
      onError: haptic.error,
    };
    if (goal) update.mutate({ id: goal.id, data }, done);
    else create.mutate({ ...data, currentAmount: 0, monthlyContribution: monthly }, done);
  };

  return {
    title,
    setTitle,
    target,
    setTarget,
    deadline,
    setDeadline,
    monthly,
    save,
    saving: request.isPending,
    titleError: checked && !title.trim() ? "Donnez-lui un nom." : undefined,
    targetError: checked && !target ? "Entrez le montant à atteindre." : undefined,
    error: request.error ? getErrorMessage(request.error, "L’objectif n’a pas pu être enregistré. Réessayez.") : null,
  };
}

export type GoalForm = ReturnType<typeof useSaveGoal>;
