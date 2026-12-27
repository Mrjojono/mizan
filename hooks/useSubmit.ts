import { useCallback, useState } from "react";
import { getErrorMessage } from "@/lib/errors";
import { haptic } from "@/motion";

/** Envoi d'un formulaire : chargement, erreur lisible, pas de double envoi. */
export function useSubmit() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fail = useCallback((message: string) => {
    haptic.error();
    setError(message);
  }, []);

  const submit = useCallback(
    async (action: () => Promise<void>, fallback: string) => {
      if (submitting) return;
      setError("");
      setSubmitting(true);
      try {
        await action();
      } catch (e) {
        fail(getErrorMessage(e, fallback));
      } finally {
        setSubmitting(false);
      }
    },
    [fail, submitting],
  );

  return { error, submitting, submit, fail, clearError: useCallback(() => setError(""), []) };
}
