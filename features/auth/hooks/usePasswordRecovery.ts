import { useRouter } from "expo-router";
import { useSubmit } from "@/hooks/useSubmit";
import { forgotPasswordStep1, forgotPasswordStep2, forgotPasswordStep3 } from "../api";
import { expectStep } from "../steps";
import { CODE_LENGTH, isEmail, isStrongPassword } from "../validation";

/** Mot de passe oublié : email, code, nouveau mot de passe. */
export function usePasswordRecovery() {
  const router = useRouter();
  const { error, submitting, submit, fail, clearError } = useSubmit();

  const sendCode = (input: string) => {
    const contact = input.trim();
    if (!isEmail(contact)) return fail("Cette adresse n’est pas complète. Exemple : afi@example.com");
    return submit(async () => {
      await forgotPasswordStep1({ contact });
      router.push({ pathname: "/(auth)/reset-code", params: { contact } });
    }, "Nous n’avons pas pu envoyer le code. Vérifiez l’adresse.");
  };

  const verifyCode = (contact: string, code: string) => {
    if (code.length !== CODE_LENGTH) return fail(`Le code a ${CODE_LENGTH} chiffres.`);
    return submit(async () => {
      expectStep(await forgotPasswordStep2({ contact, otp: code }), "reset_password");
      router.replace({ pathname: "/(auth)/reset-password", params: { contact } });
    }, "Ce code n’est pas bon, ou il a expiré.");
  };

  const savePassword = (contact: string, password: string) => {
    if (!isStrongPassword(password)) return fail("Il manque encore un élément de la liste.");
    return submit(async () => {
      await forgotPasswordStep3({ contact, newPassword: password });
      router.dismissTo({ pathname: "/(auth)/login", params: { contact, changed: "1" } });
    }, "Le mot de passe n’a pas été changé. Réessayez.");
  };

  const resendCode = async (contact: string) => {
    await forgotPasswordStep1({ contact });
  };

  return { error, submitting, clearError, sendCode, verifyCode, savePassword, resendCode };
}
