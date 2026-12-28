import { View } from "react-native";
import { useRouter } from "expo-router";
import { Lock, MessageSquareText, SlidersHorizontal } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { Point } from "@/components/ui/Point";
import { BlockedHint } from "../components/BlockedHint";
import { useSmsAccess } from "../hooks/useSmsAccess";
import { styles } from "./sources.styles";

/** Explique l'accès aux SMS avant la question d'Android. */
export function SmsIntroScreen() {
  const router = useRouter();
  const { permission, allow } = useSmsAccess();

  const accept = async () => {
    if (await allow()) router.push("/sms/weighing");
  };

  return (
    <FormScreen
      onBack={router.canGoBack() ? undefined : null}
      title="Mizan a besoin de lire les SMS de votre banque ou de votre mobile money"
      subtitle="Android va vous demander l’accès pour « envoyer et consulter ». Mizan ne fait que consulter, jamais envoyer."
      footer={
        <>
          <Button
            label={permission === "blocked" ? "Ouvrir les réglages" : "Autoriser les SMS bancaires"}
            onPress={accept}
          />
          <Button variant="soft" label="Pas maintenant" onPress={() => router.push("/sms/without")} />
        </>
      }
    >
      <View style={styles.points}>
        <Point
          tone="good"
          icon={(p) => <MessageSquareText {...p} />}
          title="Ce que nous analysons"
          text="Les opérations envoyées par votre banque et votre mobile money."
        />
        <Point
          tone="stop"
          icon={(p) => <Lock {...p} />}
          title="Ce qui reste dans votre téléphone"
          text="Vos conversations et vos codes de sécurité."
        />
        <Point
          icon={(p) => <SlidersHorizontal {...p} />}
          title="Ce que vous contrôlez"
          text="L’accès se coupe à tout moment dans votre profil."
        />
      </View>
      <BlockedHint permission={permission} />
    </FormScreen>
  );
}
