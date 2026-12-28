import { useLocalSearchParams } from "expo-router";
import { CodeForm } from "../components/CodeForm";
import { usePasswordRecovery } from "../hooks/usePasswordRecovery";
import { maskEmail } from "../validation";

export function ResetCodeScreen() {
  const { contact = "" } = useLocalSearchParams<{ contact?: string }>();
  const { error, submitting, clearError, verifyCode, resendCode } = usePasswordRecovery();

  return (
    <CodeForm
      title="Entrez le code reçu par email"
      subtitle={`Envoyé à ${maskEmail(contact)}. Regardez aussi les courriers indésirables.`}
      error={error}
      submitting={submitting}
      onEdit={clearError}
      onSubmit={(code) => verifyCode(contact, code)}
      onResend={() => resendCode(contact)}
    />
  );
}
