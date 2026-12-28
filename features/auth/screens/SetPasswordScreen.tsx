import { useLocalSearchParams, useRouter } from "expo-router";
import { LinkProblem } from "../components/LinkProblem";
import { NewPasswordForm } from "../components/NewPasswordForm";
import { useSetPassword } from "../hooks/useSetPassword";

export function SetPasswordScreen() {
  const router = useRouter();
  const { token } = useLocalSearchParams<{ token?: string }>();
  const { status, retry, error, submitting, clearError, save } = useSetPassword(token);

  if (status !== "valid") return <LinkProblem status={status} onRetry={() => retry()} />;

  return (
    <NewPasswordForm
      step="Étape 4 sur 4"
      title="Choisissez un mot de passe"
      action="Créer mon compte"
      error={error}
      submitting={submitting}
      onEdit={clearError}
      onSubmit={save}
      onBack={() => router.replace("/")}
    />
  );
}
