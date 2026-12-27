import { useRouter } from "expo-router";
import { clearMfaToken } from "@/services/storage";
import { CodeForm } from "../components/CodeForm";
import { useLogin } from "../hooks/useLogin";
import { useAuth } from "../session";
import { maskEmail } from "../validation";

export function MfaCodeScreen() {
  const router = useRouter();
  const { mfaContact } = useAuth();
  const { error, submitting, clearError, verifyCode } = useLogin();

  const changeAccount = async () => {
    await clearMfaToken();
    router.replace("/(auth)/login");
  };

  return (
    <CodeForm
      title="Entrez votre second code"
      subtitle={`Il est dans votre application de sécurité ou vos emails${mfaContact ? `, pour le compte ${maskEmail(mfaContact)}` : ""}.`}
      error={error}
      submitting={submitting}
      onEdit={clearError}
      onSubmit={verifyCode}
      onBack={changeAccount}
    />
  );
}
