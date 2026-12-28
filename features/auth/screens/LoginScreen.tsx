import { useRef, useState } from "react";
import { Text, type TextInput } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { PasswordField } from "@/components/ui/PasswordField";
import { EmailField } from "../components/EmailField";
import { useAuth } from "../session";
import { useLogin } from "../hooks/useLogin";
import { styles } from "./LoginScreen.styles";

type Params = { contact?: string; changed?: string };

/** Après un changement de mot de passe, le même écran revient : `key` repart d'un formulaire propre. */
export function LoginScreen() {
  const { contact, changed } = useLocalSearchParams<Params>();
  return <LoginForm key={`${contact}-${changed}`} contact={contact} changed={changed} />;
}

function LoginForm({ contact = "", changed }: Params) {
  const router = useRouter();
  const [email, setEmail] = useState(contact);
  const [password, setPassword] = useState("");
  const passwordRef = useRef<TextInput>(null);
  const { lost } = useAuth();
  const { error, submitting, clearError, login } = useLogin();
  const submit = () => login(email, password);

  return (
    <FormScreen
      title="Bon retour"
      onBack={() => router.replace("/")}
      footer={
        <>
          <Button label="Me connecter" loading={submitting} onPress={submit} />
          <Button variant="link" label="Créer un compte" onPress={() => router.push("/(auth)/account")} />
        </>
      }
    >
      {changed ? <Text style={styles.notice}>Mot de passe changé. Connectez-vous avec le nouveau.</Text> : null}
      {lost && !changed ? <Text style={styles.notice}>Votre session est finie. Reconnectez-vous pour continuer.</Text> : null}
      <EmailField
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          clearError();
        }}
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <PasswordField
        ref={passwordRef}
        label="Mot de passe"
        value={password}
        error={error}
        onChangeText={(text) => {
          setPassword(text);
          clearError();
        }}
        onSubmitEditing={submit}
        returnKeyType="done"
      />
      <Button
        variant="link"
        label="Mot de passe oublié"
        style={styles.forgot}
        onPress={() => router.push({ pathname: "/(auth)/forgot-password", params: { contact: email.trim() } })}
      />
    </FormScreen>
  );
}
