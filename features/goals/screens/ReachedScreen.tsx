import { useLocalSearchParams, useRouter } from "expo-router";
import { AnimatedBalance, SavingsBox } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { MomentScreen } from "@/components/ui/MomentScreen";
import { formatFcfa } from "@/lib/money";
import { colors } from "@/theme";
import { MissingGoal } from "../components/MissingGoal";
import { useGoal } from "../hooks/useGoals";

/** Temps fort : l'objectif est atteint, la balance est droite. */
export function ReachedScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { goal, isLoading } = useGoal(id);
  if (!goal) return <MissingGoal loading={isLoading} />;

  const toList = () => router.dismissTo("/(tabs)/objectifs");
  return (
    <MomentScreen
      tone="lagoon"
      visual={
        <AnimatedBalance size={300} leftColor={colors.white} right={<SavingsBox size={96} />} label="Une balance à l’équilibre" />
      }
      title="Objectif atteint"
      text={`${formatFcfa(goal.saved)} mis de côté pour « ${goal.name} ». Vous l’avez fait à votre rythme.`}
      footer={
        <>
          <Button
            label="Choisir la suite"
            onPress={() => {
              toList();
              router.push("/goal/new");
            }}
          />
          <Button variant="link" label="Revenir aux objectifs" onPress={toList} />
        </>
      }
    />
  );
}
