import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { EmailField } from "./EmailField";

type Props = {
  title: string;
  subtitle: string;
  action: string;
  step?: string;
  email: string;
  error: string;
  submitting: boolean;
  onChange: (email: string) => void;
  onSubmit: () => void;
};

/** Une seule question : l'adresse email. */
export function EmailForm({ title, subtitle, action, step, email, error, submitting, onChange, onSubmit }: Props) {
  return (
    <FormScreen
      title={title}
      subtitle={subtitle}
      step={step}
      footer={<Button label={action} loading={submitting} onPress={onSubmit} />}
    >
      <EmailField autoFocus value={email} error={error} onChangeText={onChange} onSubmitEditing={onSubmit} />
    </FormScreen>
  );
}
