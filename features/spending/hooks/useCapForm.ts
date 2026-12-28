import { useState } from "react";
import { addMonths, currentMonth } from "@/lib/dates";
import { haptic } from "@/motion";
import { useExpensesCategories } from "@/queries/useAnalysis";
import { useCaps } from "../capStore";

/** Le plafond d'une catégorie, comparé au mois dernier ou, à défaut, au mois en cours. */
export function useCapForm(category: string, onDone: () => void) {
  const month = currentMonth();
  const before = addMonths(month, -1);
  const { caps, setCap, removeCap } = useCaps();
  const [amount, setAmount] = useState<number | null>(caps[category] ?? null);
  const [checked, setChecked] = useState(false);
  const { data: now } = useExpensesCategories(month);
  const { data: past } = useExpensesCategories(before);

  const spentIn = (data: typeof now) => data?.categories.find((item) => item.category === category)?.amount ?? 0;
  const spent = spentIn(now);
  const previous = spentIn(past);

  return {
    amount,
    before,
    spent,
    previous,
    usual: previous || spent,
    exists: caps[category] !== undefined,
    error: checked && !amount ? "Entrez un montant." : undefined,
    choose: (value: number) => {
      haptic.select();
      setAmount(value);
    },
    setAmount,
    save: () => {
      setChecked(true);
      if (!amount) return haptic.error();
      setCap(category, amount);
      haptic.success();
      onDone();
    },
    remove: () => {
      removeCap(category);
      onDone();
    },
  };
}
