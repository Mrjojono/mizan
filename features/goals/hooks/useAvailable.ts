import { useSources } from "@/features/sources/sourcesStore";
import { useSavingsRate } from "@/queries/useSavings";

/** Ce qui reste d'habitude à la fin du mois : le serveur, sinon les montants saisis. null si on ne sait pas. */
export function useAvailable() {
  const { manual } = useSources();
  const { data } = useSavingsRate();
  if (data) return data.netSavings;
  return manual ? manual.income - manual.fixed - manual.other : null;
}
