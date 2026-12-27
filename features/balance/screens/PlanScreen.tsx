import { ActivityIndicator } from "react-native";
import { Bar } from "@/components/ui/Bar";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { NoteCard } from "@/components/ui/NoteCard";
import { getErrorMessage, isNotFound } from "@/lib/errors";
import { capitalize, countOf } from "@/lib/words";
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
  const { gestures, doneCount, toggle, isLoading, error, refetch } = usePlan();
  const total = gestures.length;

  if (isLoading) return <FormScreen title="Votre plan" footer={null}><ActivityIndicator size="large" color={colors.ink} /></FormScreen>;
  if (error && !isNotFound(error))
    return (
      <FormScreen
        title="Votre plan n’a pas pu être chargé"
        subtitle={getErrorMessage(error, "Réessayez dans un instant.")}
        footer={<Button label="Réessayer" onPress={() => void refetch()} />}
      />
    );
  if (total === 0)
    return <FormScreen title="Rien à faire pour l’instant" subtitle="Vos gestes apparaîtront ici dès que vos opérations seront analysées." footer={null} />;

  return (
    <FormScreen title={`${capitalize(countOf(total, "geste"))} pour monter`} subtitle={progress(doneCount, total)} footer={null}>
      <Bar value={doneCount / total} color={colors.lagoon} />
      {gestures.map((gesture) => (
        <GestureRow key={gesture.id} gesture={gesture} onToggle={() => toggle(gesture.id)} />
      ))}
      <NoteCard title="Cocher ne change pas le score" text="Il bouge avec vos vraies opérations. Les coches restent dans votre téléphone et repartent à zéro chaque mois." />
    </FormScreen>
  );
}
