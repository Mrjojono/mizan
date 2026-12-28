import { useState } from "react";
import { useRouter } from "expo-router";
import { useSubmit } from "@/hooks/useSubmit";
import { linkBankAccount, verifyBankAccount } from "@/features/auth/api";
import { useAuth } from "@/features/auth/session";
import { ACCOUNT_LENGTH, CODE_LENGTH } from "@/features/auth/validation";

/**
 * Relier son compte bancaire après l'inscription : numéro, puis code.
 * Le code part au contact que la banque connaît, jamais à l'email de Mizan :
 * c'est lui qui prouve que le compte est bien à cette personne.
 */
export function useLinkBank() {
  const router = useRouter();
  const { updateUser } = useAuth();
  const [account, setAccount] = useState("");
  /** Contact masqué par le serveur. null : le numéro n'est pas encore vérifié. */
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { error, submitting, submit, fail, clearError } = useSubmit();

  const sendCode = async (number: string) => {
    const res = await linkBankAccount(number);
    setSentTo(res.sentTo);
  };

  const checkAccount = (number: string) => {
    if (number.length !== ACCOUNT_LENGTH) return fail(`Le numéro de compte a ${ACCOUNT_LENGTH} chiffres.`);
    setAccount(number);
    return submit(() => sendCode(number), "Nous ne trouvons pas ce compte. Vérifiez le numéro.");
  };

  const verifyCode = (code: string) => {
    if (code.length !== CODE_LENGTH) return fail(`Le code a ${CODE_LENGTH} chiffres.`);
    return submit(async () => {
      const { user } = await verifyBankAccount(account, code);
      if (!user?.bankCustomerId) throw new Error("Réponse sans numéro client");
      await updateUser(user);
      router.replace("/bank/done");
    }, "Ce code n’est pas bon, ou il a expiré.");
  };

  return {
    account,
    sentTo,
    error,
    submitting,
    clearError,
    changeAccount: (next: string) => {
      setAccount(next);
      clearError();
    },
    checkAccount,
    verifyCode,
    resendCode: () => sendCode(account),
    backToAccount: () => {
      clearError();
      setSentTo(null);
    },
  };
}
