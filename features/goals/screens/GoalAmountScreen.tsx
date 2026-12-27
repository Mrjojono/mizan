import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { GoalFields } from "../components/GoalFields";
import { useGoals } from "../hooks/useGoals";
import { useSaveGoal } from "../hooks/useSaveGoal";

/** Étape 2 : le montant et la date. */
export function GoalAmountScreen() {
  const router = useRouter();
  const { name = "" } = useLocalSearchParams<{ name: string }>();
  const { monthly } = useGoals();
  const form = useSaveGoal({ name, onSaved: () => router.dismissTo("/(tabs)/objectifs") });

  return (
    <FormScreen
      title={`Combien pour « ${name} » ?`}
      step="Étape 2 sur 2"
      footer={<Button label="Créer cet objectif" loading={form.saving} onPress={form.save} />}
    >
      <GoalFields form={form} othersMonthly={monthly} />
    </FormScreen>
  );
}
