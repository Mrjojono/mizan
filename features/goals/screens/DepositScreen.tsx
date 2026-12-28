import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SavingsBox } from "@/components/brand";
import { AmountField } from "@/components/ui/AmountField";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { getErrorMessage } from "@/lib/errors";
import { formatFcfa } from "@/lib/money";
import { haptic } from "@/motion";
import { useUpdateSavingsGoal } from "@/queries/useSavings";
import { space } from "@/theme";
import { MissingGoal } from "../components/MissingGoal";
import { suggestedDeposits } from "../goals";
import { useGoal } from "../hooks/useGoals";

/** Mizan ne déplace pas d'argent : on note ce qui a été mis de côté ailleurs. */
export function DepositScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { goal, isLoading } = useGoal(id);
  const [amount, setAmount] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const update = useUpdateSavingsGoal();

  if (!goal) return <MissingGoal loading={isLoading} />;

  const save = () => {
    setChecked(true);
    if (!amount) return haptic.error();
    const currentAmount = goal.saved + amount;
    const onSuccess = () => {
      haptic.success();
      if (currentAmount >= goal.target) router.replace({ pathname: "/goal/[id]/reached", params: { id } });
      else router.back();
    };
    update.mutate({ id, data: { currentAmount } }, { onSuccess, onError: haptic.error });
  };

  const failed = update.error ? getErrorMessage(update.error, "Le versement n’a pas pu être noté. Réessayez.") : undefined;

  return (
    <FormScreen
      visual={<SavingsBox size={120} />}
      title="Combien avez-vous mis de côté ?"
      subtitle="Mizan ne déplace pas l’argent. Faites le virement dans votre banque, puis notez-le ici."
      footer={<Button label="Noter ce versement" loading={update.isPending} onPress={save} />}
    >
      <View style={styles.choices}>
        {suggestedDeposits(goal).map((value) => (
          <Button
            key={value}
            variant={value === amount ? "primary" : "soft"}
            label={formatFcfa(value)}
            onPress={() => {
              haptic.select();
              setAmount(value);
            }}
          />
        ))}
      </View>
      <AmountField
        label={`Montant pour « ${goal.name} », en F`}
        value={amount}
        onChange={setAmount}
        error={checked && !amount ? "Entrez le montant mis de côté." : failed}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
});
