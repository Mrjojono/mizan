import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { EmailForm } from "../components/EmailForm";
import { usePasswordRecovery } from "../hooks/usePasswordRecovery";

export function ForgotPasswordScreen() {
  const { contact = "" } = useLocalSearchParams<{ contact?: string }>();
  const [email, setEmail] = useState(contact);
  const { error, submitting, clearError, sendCode } = usePasswordRecovery();

  return (
    <EmailForm
      title="Changez de mot de passe"
      subtitle="Nous envoyons un code à l’adresse de votre compte."
      action="Recevoir un code"
      email={email}
      error={error}
      submitting={submitting}
      onChange={(text) => {
        setEmail(text);
        clearError();
      }}
      onSubmit={() => sendCode(email)}
    />
  );
}
