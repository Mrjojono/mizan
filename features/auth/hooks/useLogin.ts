import { useRouter } from "expo-router";
import { useSubmit } from "@/hooks/useSubmit";
import { getMfaNudgeShown } from "@/services/storage";
import { getMfaStatus } from "../api";
import { useAuth } from "../session";
import { useEnterApp } from "./useEnterApp";
import { isEmail } from "../validation";

/** On propose la double vérification une seule fois. En cas de doute, on n'interrompt pas. */
async function shouldSuggestMfa() {
  try {
    const { enabled } = await getMfaStatus();
    return !enabled && !(await getMfaNudgeShown());
  } catch {
    return false;
  }
}

export function useLogin() {
  const router = useRouter();
  const enterApp = useEnterApp();
  const auth = useAuth();
  const { error, submitting, submit, fail, clearError } = useSubmit();

  const login = (email: string, password: string) => {
    const contact = email.trim();
    if (!isEmail(contact) || !password) return fail("Entrez votre adresse email et votre mot de passe.");
    return submit(async () => {
      if ((await auth.login({ contact, password })) === "mfa") return router.push("/mfa-verify");
      if (await shouldSuggestMfa()) return router.replace("/two-step/intro");
      enterApp();
    }, "Email ou mot de passe incorrect.");
  };

  const verifyCode = (code: string) =>
    submit(async () => {
      await auth.loginWithMfa(code);
      enterApp();
    }, "Ce code n’est pas bon, ou il a expiré.");

  return { error, submitting, clearError, login, verifyCode };
}
