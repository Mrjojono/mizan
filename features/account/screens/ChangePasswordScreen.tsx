import { useState } from "react";
import { useRouter } from "expo-router";
import { Cowrie } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { PasswordField } from "@/components/ui/PasswordField";
import { PasswordRules } from "@/features/auth/components/PasswordRules";
import { useChangePassword } from "../hooks/useChangePassword";

export function ChangePasswordScreen() {
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const { done, submitting, currentError, nextError, clearError, save } = useChangePassword();

  if (done)
    return (
      <MomentScreen
        tone="lagoon"
        visual={<Cowrie size={96} />}
        title="Mot de passe changé"
        text="Il vous sera demandé à la prochaine connexion."
        footer={<Button label="Revenir à la sécurité" onPress={() => router.back()} />}
      />
    );

  return (
    <FormScreen
      title="Changer de mot de passe"
      footer={<Button label="Enregistrer" loading={submitting} onPress={() => save(current, next)} />}
    >
      <PasswordField
        label="Mot de passe actuel"
        value={current}
        error={currentError}
        onChangeText={(text) => {
          setCurrent(text);
          clearError();
        }}
      />
      <PasswordField
        isNew
        label="Nouveau mot de passe"
        value={next}
        error={nextError}
        onChangeText={(text) => {
          setNext(text);
          clearError();
        }}
      />
      <PasswordRules password={next} />
    </FormScreen>
  );
}
