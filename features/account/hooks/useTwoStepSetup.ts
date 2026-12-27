import { useState } from "react";
import { Linking } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSubmit } from "@/hooks/useSubmit";
import { useEnableEmailMfa, useEnableMfa, useVerifyEmailMfa, useVerifyMfa } from "@/queries/useMfa";

/** Où on en est : choisir la méthode, puis prouver qu'elle marche avec un premier code. */
type Step = { name: "choose" } | { name: "email" } | { name: "app"; secret: string; uri: string };

export function useTwoStepSetup() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const [step, setStep] = useState<Step>({ name: "choose" });
  const { error, submitting, submit, fail, clearError } = useSubmit();
  const enableEmail = useEnableEmailMfa().mutateAsync;
  const enableApp = useEnableMfa().mutateAsync;
  const verifyEmail = useVerifyEmailMfa().mutateAsync;
  const verifyApp = useVerifyMfa().mutateAsync;

  const start = (method: "email" | "app") =>
    submit(async () => {
      if (method === "email") {
        await enableEmail();
        return setStep({ name: "email" });
      }
      const { secret, uri } = await enableApp();
      setStep({ name: "app", secret, uri });
    }, "L’activation n’a pas démarré. Réessayez.");

  const verify = (code: string) => {
    if (code.length < 6) return fail("Le code contient 6 chiffres.");
    return submit(async () => {
      await (step.name === "email" ? verifyEmail(code) : verifyApp(code));
      router.replace({ pathname: "/two-step/done", params: { from } });
    }, "Ce code n’est pas bon, ou il a expiré.");
  };

  const openApp = () => {
    if (step.name !== "app") return;
    Linking.openURL(step.uri).catch(() => fail("Aucune application de codes trouvée. Installez-en une, ou copiez la clé dans la vôtre."));
  };

  return {
    step,
    error,
    submitting,
    clearError,
    start,
    verify,
    openApp,
    resend: async () => {
      await enableEmail();
    },
    backToChoice: () => {
      clearError();
      setStep({ name: "choose" });
    },
  };
}
