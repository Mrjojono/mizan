import { AnimatedBalance, SavingsBox } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { colors } from "@/theme";
import { useEnterApp } from "../hooks/useEnterApp";

export function ReadyScreen() {
  const enterApp = useEnterApp();

  return (
    <MomentScreen
      tone="ink"
      title="Votre compte est prêt"
      text="Voyons ce qui entre et ce qui sort."
      visual={
        <AnimatedBalance
          size={300}
          ink={colors.white}
          right={<SavingsBox size={100} />}
          label="Balance en équilibre entre l’argent et la tirelire"
        />
      }
      footer={<Button variant="accent" label="Commencer" onPress={enterApp} />}
    />
  );
}
