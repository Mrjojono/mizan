import { useRouter } from "expo-router";
import { AnimatedBalance, Money, Weight } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { capitalize, countOf } from "@/lib/words";
import { colors } from "@/theme";
import { useCowries } from "../cowrieStore";
import { useChallengeQuestions } from "../hooks/useChallengeQuestions";

/** Porte d'entrée du défi. Déjà joué aujourd'hui : on peut rejouer, sans nouveau cauri. */
export function IntroScreen() {
  const router = useRouter();
  const { finished } = useCowries();
  const { questions } = useChallengeQuestions();
  const count = capitalize(countOf(questions.length, "question"));
  const personal = questions[0].kind === "guess" || questions[0].kind === "duel";

  return (
    <MomentScreen
      tone="ink"
      visual={
        <AnimatedBalance
          size={290}
          tilt={-4}
          left={<Money size={100} />}
          right={<Weight size={80} />}
          ink={colors.white}
          label="Votre argent d’un côté, un poids mystère de l’autre"
        />
      }
      title="Connaissez-vous vraiment votre argent ?"
      text={
        finished
          ? "Vous avez déjà joué aujourd’hui. Rejouez pour le plaisir : une question déjà gagnée ne rapporte pas deux fois."
          : personal
            ? `${count}, dont certaines sur vos vrais chiffres. Une minute, et rien à réviser.`
            : `${count}. Une minute, et rien à réviser.`
      }
      footer={
        <>
          <Button variant="accent" label={finished ? "Rejouer" : "Jouer"} onPress={() => router.replace("/challenge/play")} />
          <Button variant="onInk" label="Plus tard" onPress={() => router.back()} />
        </>
      }
    />
  );
}
