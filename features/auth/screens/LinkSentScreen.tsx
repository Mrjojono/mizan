import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Mail } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { Enter } from "@/motion";
import { colors } from "@/theme";
import { maskEmail } from "../validation";
import { styles } from "./LinkSentScreen.styles";

export function LinkSentScreen() {
  const router = useRouter();
  const { contact } = useLocalSearchParams<{ contact?: string }>();

  return (
    <MomentScreen
      tone="saffron"
      title="Regardez vos emails"
      text={`Ouvrez le lien envoyé à ${contact ? maskEmail(contact) : "votre adresse"} depuis ce téléphone. Il sert à créer votre mot de passe.`}
      visual={
        <Enter>
          <View style={styles.disc}>
            <Mail size={48} color={colors.ink} />
          </View>
        </Enter>
      }
      footer={
        <>
          <Button label="J’ai créé mon mot de passe" onPress={() => router.replace("/(auth)/login")} />
          <Button variant="link" label="Je n’ai rien reçu" onPress={() => router.replace("/(auth)/account")} />
        </>
      }
    />
  );
}
