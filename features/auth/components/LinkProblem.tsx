import { useRouter } from "expo-router";
import { AnimatedBalance } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { colors } from "@/theme";

type Props = { status: "checking" | "invalid" | "offline"; onRetry: () => void };

const COPY = {
  checking: { title: "Un instant", text: "Nous vérifions votre lien." },
  offline: { title: "Pas de connexion", text: "Vérifiez votre réseau, puis réessayez. Votre lien est toujours là." },
  invalid: {
    title: "Ce lien ne marche plus",
    text: "Il a expiré ou a déjà servi. Refaites l’inscription pour en recevoir un autre.",
  },
};

export function LinkProblem({ status, onRetry }: Props) {
  const router = useRouter();
  const checking = status === "checking";

  return (
    <MomentScreen
      tone="saffron"
      title={COPY[status].title}
      text={COPY[status].text}
      visual={<AnimatedBalance key={status} size={260} loading={checking} rightColor={colors.white} label="Balance" />}
      footer={
        checking ? null : (
          <>
            {status === "offline" ? (
              <Button label="Réessayer" onPress={onRetry} />
            ) : (
              <Button label="Refaire l’inscription" onPress={() => router.replace("/(auth)/account")} />
            )}
            <Button variant="link" label="J’ai déjà un compte" onPress={() => router.replace("/(auth)/login")} />
          </>
        )
      }
    />
  );
}
