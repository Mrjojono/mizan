import { useFullOverview } from "@/queries/useAnalysis";
import { currentMonth } from "@/lib/dates";
import { isFailure } from "@/lib/errors";
import { useSources } from "../sourcesStore";

/** Ce qui entre et sort ce mois-ci : chiffres du serveur, sinon montants saisis à la main. */
export function useMonthTotals() {
  const { manual } = useSources();
  const { data, isLoading, error } = useFullOverview(currentMonth());

  const cash = data?.cashFlow;
  const fromServer = cash ? { moneyIn: cash.totalCredits.amount, moneyOut: cash.totalDebits.amount } : null;
  const typed = manual ? { moneyIn: manual.income, moneyOut: manual.fixed + manual.other } : null;

  const hasServer = !!fromServer && fromServer.moneyIn + fromServer.moneyOut > 0;
  const totals = hasServer ? fromServer : typed;
  return { totals, estimated: !hasServer && !!typed, isLoading: isLoading && !typed, failed: !totals && isFailure(error) };
}
