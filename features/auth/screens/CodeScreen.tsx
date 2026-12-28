import { useLocalSearchParams } from "expo-router";
import { CodeForm } from "../components/CodeForm";
import { useSignUp } from "../hooks/useSignUp";
import { maskEmail } from "../validation";

export function CodeScreen() {
  const { account = "", contact = "" } = useLocalSearchParams<{ account?: string; contact?: string }>();
  const { error, submitting, clearError, verifyCode, resendCode } = useSignUp();

  return (
    <CodeForm
      step="Étape 3 sur 4"
      title="Entrez le code reçu par email"
      subtitle={`Envoyé à ${maskEmail(contact)}. Regardez aussi les courriers indésirables.`}
      error={error}
      submitting={submitting}
      onEdit={clearError}
      onSubmit={(code) => verifyCode(account, contact, code)}
      onResend={() => resendCode(account, contact)}
    />
  );
}
