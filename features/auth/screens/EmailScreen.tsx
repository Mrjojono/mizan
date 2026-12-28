import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { EmailForm } from "../components/EmailForm";
import { useSignUp } from "../hooks/useSignUp";

export function EmailScreen() {
  const { account = "" } = useLocalSearchParams<{ account?: string }>();
  const [email, setEmail] = useState("");
  const { error, submitting, clearError, sendCode } = useSignUp();

  return (
    <EmailForm
      step="Étape 2 sur 4"
      title="Quelle est votre adresse email ?"
      subtitle={`${account ? "Celle que votre banque connaît. " : ""}Vous l’utiliserez pour vous connecter.`}
      action="Recevoir mon code"
      email={email}
      error={error}
      submitting={submitting}
      onChange={(text) => {
        setEmail(text);
        clearError();
      }}
      onSubmit={() => sendCode(account, email)}
    />
  );
}
