import { useState } from "react";
import { isAxiosError } from "axios";
import { changePassword } from "@/features/auth/api";
import { isStrongPassword } from "@/features/auth/validation";
import { useSubmit } from "@/hooks/useSubmit";

type Field = "current" | "next";

/** Le serveur répond en anglais quand l'ancien mot de passe est faux. */
const isWrongCurrent = (error: unknown) => isAxiosError(error) && /current password/i.test(String(error.response?.data?.message));

export function useChangePassword() {
  const { error, submitting, submit, fail, clearError } = useSubmit();
  const [field, setField] = useState<Field>("current");
  const [done, setDone] = useState(false);

  const refuse = (where: Field, message: string) => {
    setField(where);
    fail(message);
  };

  const save = (current: string, next: string) => {
    if (!current) return refuse("current", "Entrez votre mot de passe actuel.");
    if (!isStrongPassword(next)) return refuse("next", "Il manque encore un élément de la liste.");
    if (next === current) return refuse("next", "Choisissez un mot de passe différent de l’actuel.");
    setField("next");
    return submit(async () => {
      try {
        await changePassword(current, next);
        setDone(true);
      } catch (e) {
        if (!isWrongCurrent(e)) throw e;
        refuse("current", "Ce n’est pas votre mot de passe actuel.");
      }
    }, "Le mot de passe n’a pas été changé. Réessayez.");
  };

  return {
    done,
    submitting,
    save,
    clearError,
    currentError: field === "current" ? error : "",
    nextError: field === "next" ? error : "",
  };
}
