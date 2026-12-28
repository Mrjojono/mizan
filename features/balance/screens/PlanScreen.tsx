import { useRouter } from "expo-router";
import { SavingsBox } from "@/components/brand";
import { Bar } from "@/components/ui/Bar";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { NoteCard } from "@/components/ui/NoteCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { getErrorMessage, isNotFound } from "@/lib/errors";
import { capitalize, countOf } from "@/lib/words";
import { Cascade } from "@/motion";
import { colors } from "@/theme";
import { GestureRow } from "../components/GestureRow";
import { usePlan } from "../hooks/usePlan";

const progress = (done: number, total: number) => {
  if (done === 0) return "Commencez par le premier, c’est le plus utile.";
  if (done === total) return "Tout est fait pour ce mois-ci.";
  return `${capitalize(countOf(done, "geste"))} fait${done > 1 ? "s" : ""}, encore ${countOf(total - done, "geste")}.`;
};

/** Les conseils du serveur, à cocher dans le mois. */
export function PlanScreen() {
  const router = useRouter();
  const { gestures, doneCount, toggle, isLoading, error, refetch } = usePlan();
  const total = gestures.length;

  if (isLoading) return <FormScreen title="Votre plan" footer={null}><Skeleton rows={3} /></FormScreen>;
  if (error && !isNotFound(error))
    return (
      <FormScreen
        title="Votre plan n’a pas pu être chargé"
        subtitle={getErrorMessage(error, "Réessayez dans un instant.")}
        footer={<Button label="Réessayer" onPress={() => void refetch()} />}
      />
    );
  // Une réponse vide veut dire que tout va bien ; pas de réponse du tout, que rien n'est encore analysé.
  if (total === 0)
    return error ? (
      <FormScreen title="Votre plan arrive bientôt" subtitle="Vos gestes apparaîtront ici dès que vos opérations seront analysées." footer={null} />
    ) : (
      <FormScreen
        visual={<SavingsBox size={140} />}
        title="Rien à corriger ce mois-ci"
        subtitle="Vos quatre poids tiennent bien. C’est le bon moment pour avancer sur un projet."
        footer={<Button label="Voir mes objectifs" onPress={() => router.dismissTo("/(tabs)/objectifs")} />}
      />
    );

  return (
    <FormScreen title={`${capitalize(countOf(total, "geste"))} pour monter`} subtitle={progress(doneCount, total)} footer={null}>
      <Bar value={doneCount / total} color={colors.lagoon} />
      <Cascade>
        {gestures.map((gesture) => (
          <GestureRow key={gesture.id} gesture={gesture} onToggle={() => toggle(gesture.id)} />
        ))}
      </Cascade>
      <NoteCard title="Cocher ne change pas le score" text="Il bouge avec vos vraies opérations. Les coches restent dans votre téléphone et repartent à zéro chaque mois." />
    </FormScreen>
  );
}
