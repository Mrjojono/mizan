import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { PasswordField } from "@/components/ui/PasswordField";
import { PasswordRules } from "./PasswordRules";

type Props = {
  title: string;
  action: string;
  step?: string;
  error: string;
  submitting: boolean;
  onEdit: () => void;
  onSubmit: (password: string) => void;
  onBack?: () => void;
};

/** Création et changement de mot de passe : un seul champ, l'œil évite de le saisir deux fois. */
export function NewPasswordForm({ title, action, step, error, submitting, onEdit, onSubmit, onBack }: Props) {
  const [password, setPassword] = useState("");

  return (
    <FormScreen
      title={title}
      step={step}
      onBack={onBack}
      footer={<Button label={action} loading={submitting} onPress={() => onSubmit(password)} />}
    >
      <PasswordField
        isNew
        autoFocus
        label="Mot de passe"
        value={password}
        error={error}
        onChangeText={(text) => {
          setPassword(text);
          onEdit();
        }}
        onSubmitEditing={() => onSubmit(password)}
        returnKeyType="done"
      />
      <PasswordRules password={password} />
    </FormScreen>
  );
}
