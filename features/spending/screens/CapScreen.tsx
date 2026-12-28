import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { categoryOf } from "@/components/money/categories";
import { AmountField } from "@/components/ui/AmountField";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { inMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { colors, space, type } from "@/theme";
import { capEffect, suggestedCaps } from "../caps";
import { useCapForm } from "../hooks/useCapForm";

/** Combien dépenser au plus dans une catégorie, chaque mois. */
export function CapScreen() {
  const router = useRouter();
  const { category = "" } = useLocalSearchParams<{ category: string }>();
  const form = useCapForm(category, () => router.back());
  const { label } = categoryOf(category);
  const past = form.previous > 0 ? ` et ${formatFcfa(form.previous)} ${inMonth(form.before.month).toLowerCase()}` : "";

  return (
    <FormScreen
      title={`Combien au plus par mois pour « ${label} » ?`}
      subtitle={`Vous avez dépensé ${formatFcfa(form.spent)} ce mois-ci${past}.`}
      footer={
        <>
          <Button label={form.exists ? "Changer ce plafond" : "Fixer ce plafond"} onPress={form.save} />
          {form.exists ? <Button variant="soft" label="Retirer le plafond" onPress={form.remove} /> : null}
        </>
      }
    >
      <View style={styles.choices}>
        {suggestedCaps(form.usual).map((value) => (
          <Button
            key={value}
            variant={value === form.amount ? "primary" : "soft"}
            label={formatFcfa(value)}
            onPress={() => form.choose(value)}
          />
        ))}
      </View>
      <AmountField label="Plafond, en F" value={form.amount} onChange={form.setAmount} error={form.error} />
      {form.amount && form.usual > 0 ? <Text style={styles.effect}>{capEffect(form.usual, form.amount)}</Text> : null}
      <Text style={styles.text}>
        À 80 % du plafond, Mizan le signale dans vos dépenses. Il ne bloque aucun paiement. Le plafond reste dans ce téléphone.
      </Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  effect: { ...type.bodyBold, color: colors.ink },
  text: { ...type.body, color: colors.muted },
});
