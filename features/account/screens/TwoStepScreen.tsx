import { ActivityIndicator } from "react-native";
import { Mail, Smartphone } from "lucide-react-native";
import { FieldError } from "@/components/ui/FieldError";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { CodeForm } from "@/features/auth/components/CodeForm";
import { useAuth } from "@/features/auth/session";
import { maskEmail } from "@/features/auth/validation";
import { colors } from "@/theme";
import { AppCodeForm } from "../components/AppCodeForm";
import { useTwoStepSetup } from "../hooks/useTwoStepSetup";

export function TwoStepScreen() {
  const { user } = useAuth();
  const setup = useTwoStepSetup();
  const { step, error, submitting, clearError, verify, backToChoice } = setup;
  const code = { error, submitting, onEdit: clearError, onSubmit: verify, onBack: backToChoice };

  if (step.name === "email")
    return (
      <CodeForm
        {...code}
        title="Entrez le code envoyé par email"
        subtitle={`Il confirme que c’est bien vous.${user?.email ? ` Envoyé à ${maskEmail(user.email)}.` : ""}`}
        onResend={setup.resend}
      />
    );
  if (step.name === "app") return <AppCodeForm {...code} secret={step.secret} onOpenApp={setup.openApp} />;

  return (
    <FormScreen
      title="Où recevoir votre second code ?"
      subtitle="Il sera demandé après votre mot de passe. Quelqu’un qui le devine ne pourra pas entrer."
      footer={null}
    >
      <ListRow
        icon={(p) => <Mail {...p} />}
        title="Par email"
        text="Le plus simple, sans rien installer"
        onPress={() => void setup.start("email")}
      />
      <ListRow
        icon={(p) => <Smartphone {...p} />}
        title="Dans une application de codes"
        text="Google Authenticator, Authy. Marche sans réseau"
        onPress={() => void setup.start("app")}
      />
      {submitting ? <ActivityIndicator size="large" color={colors.ink} /> : null}
      {error ? <FieldError message={error} /> : null}
    </FormScreen>
  );
}
