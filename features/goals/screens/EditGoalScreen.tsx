import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { FormScreen } from "@/components/ui/FormScreen";
import { Sheet } from "@/components/ui/Sheet";
import { TextField } from "@/components/ui/TextField";
import { getErrorMessage } from "@/lib/errors";
import { useDeleteSavingsGoal } from "@/queries/useSavings";
import { GoalFields } from "../components/GoalFields";
import { MissingGoal } from "../components/MissingGoal";
import type { Goal } from "../goals";
import { useGoal } from "../hooks/useGoals";
import { useSaveGoal } from "../hooks/useSaveGoal";

function EditForm({ goal, othersMonthly }: { goal: Goal; othersMonthly: number }) {
  const router = useRouter();
  const form = useSaveGoal({ name: goal.name, goal, onSaved: () => router.back() });
  const remove = useDeleteSavingsGoal();

  const [asking, setAsking] = useState(false);
  const close = () => setAsking(false);

  const confirm = () => {
    close();
    remove.mutate(goal.id, { onSuccess: () => router.dismissTo("/(tabs)/objectifs") });
  };

  return (
    <FormScreen
      title="Modifier l’objectif"
      footer={
        <>
          <Button label="Enregistrer" loading={form.saving} onPress={form.save} />
          <Button variant="link" label="Supprimer l’objectif" disabled={remove.isPending} onPress={() => setAsking(true)} />
        </>
      }
    >
      <TextField label="Nom" maxLength={40} value={form.title} onChangeText={form.setTitle} error={form.titleError} />
      <GoalFields form={form} othersMonthly={othersMonthly} />
      {remove.error ? <FieldError message={getErrorMessage(remove.error, "La suppression n’a pas marché. Réessayez.")} /> : null}
      <Sheet
        visible={asking}
        onClose={close}
        title={`Supprimer « ${goal.name} » ?`}
        text="Votre argent ne bouge pas, seul le suivi disparaît."
      >
        <Button variant="danger" label="Supprimer" onPress={confirm} />
        <Button variant="soft" label="Garder l’objectif" onPress={close} />
      </Sheet>
    </FormScreen>
  );
}

export function EditGoalScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { goal, othersMonthly, isLoading } = useGoal(id);
  return goal ? <EditForm goal={goal} othersMonthly={othersMonthly} /> : <MissingGoal loading={isLoading} />;
}
