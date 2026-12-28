import { useCallback, useEffect, useState } from "react";
import { currentMonth } from "@/lib/dates";
import { getErrorMessage } from "@/lib/errors";
import { usePrefetchOverview } from "@/queries/useAnalysis";
import { countSent, syncSms } from "../sms/sync";

export type WeighingStep = "reading" | "computing" | "done" | "empty" | "error";

/** Chaque étape reste assez longtemps pour être lue, même quand tout va vite. */
const STEP_MS = 1100;
const pause = () => new Promise((resolve) => setTimeout(resolve, STEP_MS));

/** Première lecture : envoie les SMS puis attend que les chiffres soient relus. */
export function useWeighing() {
  const prefetch = usePrefetchOverview();
  const [step, setStep] = useState<WeighingStep>("reading");
  const [error, setError] = useState("");

  const run = useCallback(async () => {
    setStep("reading");
    setError("");
    try {
      await Promise.all([syncSms(), pause()]);
      if (countSent() === 0) return setStep("empty");
      setStep("computing");
      await Promise.all([prefetch(currentMonth()), pause()]);
      setStep("done");
    } catch (e) {
      setError(getErrorMessage(e, "Les messages n’ont pas pu être analysés."));
      setStep("error");
    }
  }, [prefetch]);

  useEffect(() => {
    void run();
  }, [run]);

  return { step, error, retry: run };
}
