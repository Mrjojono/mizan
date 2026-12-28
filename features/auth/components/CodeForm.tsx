import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CodeField } from "@/components/ui/CodeField";
import { FormScreen } from "@/components/ui/FormScreen";
import { ResendCode } from "./ResendCode";

type Props = {
  title: string;
  subtitle: string;
  step?: string;
  error: string;
  submitting: boolean;
  onEdit: () => void;
  onSubmit: (code: string) => void;
  /** Absent quand le code vient d'une application : il n'y a rien à renvoyer. */
  onResend?: () => Promise<void>;
  onBack?: () => void;
};

/** Saisie d'un code à 6 chiffres : inscription, mot de passe oublié, double vérification. */
export function CodeForm({ title, subtitle, step, error, submitting, onEdit, onSubmit, onResend, onBack }: Props) {
  const [code, setCode] = useState("");

  return (
    <FormScreen
      title={title}
      subtitle={subtitle}
      step={step}
      onBack={onBack}
      footer={<Button label="Vérifier" loading={submitting} onPress={() => onSubmit(code)} />}
    >
      <CodeField
        value={code}
        error={error}
        onChange={(next) => {
          setCode(next);
          onEdit();
        }}
        onComplete={onSubmit}
      />
      {onResend ? <ResendCode onResend={onResend} /> : null}
    </FormScreen>
  );
}
