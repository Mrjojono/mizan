import { useLocalSearchParams, useRouter } from "expo-router";
import { ShieldCheck } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { useEnterApp } from "@/features/auth/hooks/useEnterApp";
import { colors } from "@/theme";

export function TwoStepDoneScreen() {
  const router = useRouter();
  const enterApp = useEnterApp();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const afterLogin = from === "login";

  return (
    <MomentScreen
      tone="lagoon"
      visual={<ShieldCheck size={112} strokeWidth={1.5} color={colors.ink} />}
      title="Double vérification activée"
      text="Un second code vous sera demandé à chaque connexion."
      footer={
        <Button
          label={afterLogin ? "Ouvrir Mizan" : "Revenir à la sécurité"}
          onPress={() => (afterLogin ? enterApp() : router.dismissTo("/securite"))}
        />
      }
    />
  );
}
