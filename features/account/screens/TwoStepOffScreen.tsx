import { useState } from "react";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { PasswordField } from "@/components/ui/PasswordField";
import { useSubmit } from "@/hooks/useSubmit";
import { useDisableMfa } from "@/queries/useMfa";

/** Couper la protection demande le mot de passe. */
export function TwoStepOffScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const { error, submitting, submit, fail, clearError } = useSubmit();
  const disable = useDisableMfa().mutateAsync;

  const save = () => {
    if (!password) return fail("Entrez votre mot de passe.");
    return submit(async () => {
      await disable(password);
      router.back();
    }, "Ce n’est pas le bon mot de passe.");
  };

  return (
    <FormScreen
      title="Couper la double vérification ?"
      subtitle="Votre mot de passe suffira pour entrer. Votre compte sera moins protégé."
      footer={
        <>
          <Button variant="danger" label="Couper" loading={submitting} onPress={() => void save()} />
          <Button variant="soft" label="Garder la protection" disabled={submitting} onPress={() => router.back()} />
        </>
      }
    >
      <PasswordField
        label="Votre mot de passe"
        value={password}
        error={error}
        onChangeText={(text) => {
          setPassword(text);
          clearError();
        }}
      />
    </FormScreen>
  );
}
