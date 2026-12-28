import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { TextField } from "@/components/ui/TextField";
import { ACCOUNT_LENGTH, onlyDigits } from "../validation";

const clean = (text: string) => onlyDigits(text).slice(0, ACCOUNT_LENGTH);

type Props = {
  title: string;
  subtitle: string;
  step?: string;
  account: string;
  error: string;
  submitting: boolean;
  onChange: (account: string) => void;
  onSubmit: (account: string) => void;
  /** Sous le bouton, par exemple pour continuer sans numéro. */
  other?: ReactNode;
};

/** Une seule question : le numéro de compte. À l'inscription, ou plus tard depuis le profil. */
export function AccountNumberForm({ title, subtitle, step, account, error, submitting, onChange, onSubmit, other }: Props) {
  return (
    <FormScreen
      step={step}
      title={title}
      subtitle={subtitle}
      footer={
        <>
          <Button label="Continuer" loading={submitting} onPress={() => onSubmit(account)} />
          {other}
        </>
      }
    >
      <TextField
        autoFocus
        label="Numéro de compte"
        hint={`${ACCOUNT_LENGTH} chiffres, en haut de votre relevé`}
        value={account}
        error={error}
        onChangeText={(text) => onChange(clean(text))}
        // Le texte du champ, pas `account` : une validation très rapide arrive avant sa mise à jour.
        onSubmitEditing={(event) => onSubmit(clean(event.nativeEvent.text))}
        keyboardType="number-pad"
        returnKeyType="next"
        submitBehavior="submit"
      />
    </FormScreen>
  );
}
