import { useRouter } from "expo-router";
import { Necklace } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { countOf, goodAnswers } from "@/lib/words";
import { NECKLACE, useCowries } from "../cowrieStore";
import { shareChallenge } from "../share";

/** Fin de partie : le collier grandit, et on repart avec quelque chose à faire. */
export function ChallengeEnd({ won, total }: { won: number; total: number }) {
  const router = useRouter();
  const { inNecklace } = useCowries();
  const left = NECKLACE - inNecklace;

  return (
    <MomentScreen
      tone="ink"
      visual={<Necklace count={inNecklace} total={NECKLACE} />}
      title={won > 0 ? `${goodAnswers(won)} sur ${total}` : "Maintenant, vous savez"}
      text={
        left === 0
          ? "Votre collier est complet. Le prochain commence demain."
          : `Encore ${countOf(left, "cauri")} pour finir le collier. De nouvelles questions demain.`
      }
      footer={
        <>
          <Button variant="accent" label="Voir mon plan" onPress={() => router.replace("/conseils")} />
          <Button variant="onInk" label="Défier un proche" onPress={() => void shareChallenge(won, total)} />
          <Button variant="onInk" label="Terminer" onPress={() => router.back()} />
        </>
      }
    />
  );
}
