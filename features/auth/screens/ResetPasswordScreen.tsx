import { useLocalSearchParams } from "expo-router";
import { NewPasswordForm } from "../components/NewPasswordForm";
import { usePasswordRecovery } from "../hooks/usePasswordRecovery";

export function ResetPasswordScreen() {
  const { contact = "" } = useLocalSearchParams<{ contact?: string }>();
  const { error, submitting, clearError, savePassword } = usePasswordRecovery();

  return (
    <NewPasswordForm
      title="Choisissez un nouveau mot de passe"
      action="Enregistrer"
      error={error}
      submitting={submitting}
      onEdit={clearError}
      onSubmit={(password) => savePassword(contact, password)}
    />
  );
}
