import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { TextField } from "@/components/ui/TextField";
import { useSignUp } from "../hooks/useSignUp";
import { ACCOUNT_LENGTH, onlyDigits } from "../validation";

export function AccountScreen() {
  const [account, setAccount] = useState("");
  const { error, submitting, clearError, checkAccount, skipAccount } = useSignUp();
  const submit = () => checkAccount(account);

  return (
    <FormScreen
      step="Étape 1 sur 4"
      title="Quel est votre numéro de compte ?"
      subtitle="Il nous sert à retrouver votre dossier à la banque. Vous pouvez aussi vous inscrire sans."
      footer={
        <>
          <Button label="Continuer" loading={submitting} onPress={submit} />
          <Button variant="link" label="Je n’ai pas de numéro de compte" disabled={submitting} onPress={skipAccount} />
        </>
      }
    >
      <TextField
        autoFocus
        label="Numéro de compte"
        hint={`${ACCOUNT_LENGTH} chiffres, en haut de votre relevé`}
        value={account}
        error={error}
        onChangeText={(text) => {
          setAccount(onlyDigits(text).slice(0, ACCOUNT_LENGTH));
          clearError();
        }}
        onSubmitEditing={submit}
        keyboardType="number-pad"
        returnKeyType="next"
        submitBehavior="submit"
      />
    </FormScreen>
  );
}
