import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AccountNumberForm } from "../components/AccountNumberForm";
import { useSignUp } from "../hooks/useSignUp";

export function AccountScreen() {
  const [account, setAccount] = useState("");
  const { error, submitting, clearError, checkAccount, skipAccount } = useSignUp();

  return (
    <AccountNumberForm
      step="Étape 1 sur 4"
      title="Quel est votre numéro de compte ?"
      subtitle="Il nous sert à retrouver votre dossier à la banque. Vous pouvez aussi vous inscrire sans."
      account={account}
      error={error}
      submitting={submitting}
      onChange={(next) => {
        setAccount(next);
        clearError();
      }}
      onSubmit={checkAccount}
      other={<Button variant="link" label="Je n’ai pas de numéro de compte" disabled={submitting} onPress={skipAccount} />}
    />
  );
}
