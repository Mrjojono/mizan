import { useRouter } from "expo-router";
import { ShieldCheck } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { useEnterApp } from "@/features/auth/hooks/useEnterApp";
import { setMfaNudgeShown } from "@/services/storage";
import { colors } from "@/theme";

/** Proposée une seule fois, juste après la connexion. */
export function TwoStepIntroScreen() {
  const router = useRouter();
  const enterApp = useEnterApp();

  return (
    <MomentScreen
      tone="ink"
      visual={<ShieldCheck size={112} strokeWidth={1.5} color={colors.lagoon} />}
      title="Protégez vos chiffres avec un second code"
      text="Même si quelqu’un devine votre mot de passe, il ne pourra pas entrer. Une minute suffit."
      footer={
        <>
          <Button
            variant="accent"
            label="Activer"
            onPress={() => {
              void setMfaNudgeShown();
              router.push({ pathname: "/two-step", params: { from: "login" } });
            }}
          />
          <Button
            variant="onInk"
            label="Plus tard"
            onPress={() => {
              void setMfaNudgeShown();
              enterApp();
            }}
          />
        </>
      }
    />
  );
}
