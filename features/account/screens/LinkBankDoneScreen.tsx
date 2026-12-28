import { useRouter } from "expo-router";
import { Landmark } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { colors } from "@/theme";

export function LinkBankDoneScreen() {
  const router = useRouter();

  return (
    <MomentScreen
      tone="lagoon"
      visual={<Landmark size={112} strokeWidth={1.5} color={colors.ink} />}
      title="Votre compte bancaire est relié"
      text="Votre numéro client est maintenant dans « Mes informations »."
      footer={<Button label="Revenir au profil" onPress={() => router.dismissTo("/profile")} />}
    />
  );
}
