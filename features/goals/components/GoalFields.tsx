import { StyleSheet, Text, View } from "react-native";
import { AmountField } from "@/components/ui/AmountField";
import { FieldError } from "@/components/ui/FieldError";
import { MonthStepper } from "@/components/ui/MonthStepper";
import { NoteCard } from "@/components/ui/NoteCard";
import { addMonths, currentMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { colors, space, type } from "@/theme";
import { useAvailable } from "../hooks/useAvailable";
import type { GoalForm } from "../hooks/useSaveGoal";

/** Montant, date, et ce que ça demande chaque mois. `othersMonthly` : le rythme des autres objectifs. */
export function GoalFields({ form, othersMonthly }: { form: GoalForm; othersMonthly: number }) {
  const available = useAvailable();
  const needed = othersMonthly + form.monthly;
  const fits = available !== null && needed <= available;

  return (
    <>
      <AmountField label="Montant à atteindre, en F" value={form.target} onChange={form.setTarget} error={form.targetError} />
      <MonthStepper
        label="Pour quand ?"
        value={form.deadline}
        min={addMonths(currentMonth(), 1)}
        onChange={form.setDeadline}
      />
      {form.monthly > 0 ? (
        <View accessible style={styles.monthly}>
          <Text style={styles.label}>À mettre de côté</Text>
          <Text style={styles.amount}>{formatFcfa(form.monthly)} par mois</Text>
        </View>
      ) : null}
      {form.monthly > 0 && available !== null ? (
        <NoteCard
          tone={fits ? "neutral" : "attention"}
          title={fits ? "Ça tient dans votre mois" : "C’est plus que ce qu’il vous reste"}
          text={
            available > 0
              ? `Vos objectifs demanderont ${formatFcfa(needed)} par mois, sur ${formatFcfa(available)} disponibles.`
              : "En ce moment, il ne vous reste rien à la fin du mois. Une date plus lointaine allège l’effort."
          }
        />
      ) : null}
      {form.error ? <FieldError message={form.error} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  monthly: { gap: space.xs },
  label: { ...type.body, color: colors.muted },
  amount: { ...type.title1, color: colors.ink },
});
