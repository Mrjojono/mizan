import { Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { useCountdown } from "@/hooks/useCountdown";
import { useSubmit } from "@/hooks/useSubmit";
import { styles } from "./CodeForm.styles";

const WAIT_SECONDS = 60;

export function ResendCode({ onResend }: { onResend: () => Promise<void> }) {
  const { left, label, restart } = useCountdown(WAIT_SECONDS);
  const { error, submitting, submit } = useSubmit();

  const resend = () =>
    submit(async () => {
      await onResend();
      restart();
    }, "Le code n’a pas pu être renvoyé. Réessayez.");

  return (
    <View style={styles.resend}>
      {left > 0 ? (
        <Text style={styles.wait}>Renvoyer le code dans {label}</Text>
      ) : (
        <Button variant="link" label="Renvoyer le code" loading={submitting} onPress={resend} />
      )}
      {error ? <FieldError message={error} /> : null}
    </View>
  );
}
