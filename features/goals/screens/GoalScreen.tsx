import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FillingBox } from "@/components/brand";
import { Band } from "@/components/ui/Band";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { currentMonth, monthYear } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { colors, type } from "@/theme";
import { isLate, isReached, percentOf, readyOn, shareOf, type Goal } from "../goals";
import { useGoal } from "../hooks/useGoals";
import { MissingGoal } from "../components/MissingGoal";

function outlook(goal: Goal) {
  const amounts = `${formatFcfa(goal.saved)} sur ${formatFcfa(goal.target)}.`;
  const now = currentMonth();
  if (isReached(goal)) return `${amounts} Objectif atteint.`;
  if (isLate(goal, now)) return `${amounts} La date est passée : choisissez-en une nouvelle.`;
  const ready = readyOn(goal, now);
  if (!ready) return `${amounts} Donnez-lui une date pour connaître votre rythme.`;
  return `${amounts} Avec ${formatFcfa(goal.monthly)} par mois, c’est prêt en ${monthYear(ready)}.`;
}

/** Un objectif : la tirelire se remplit selon ce qui est déjà mis de côté. */
export function GoalScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { goal, isLoading } = useGoal(id);

  if (isLoading) return <FormScreen title="Votre objectif" footer={null}><ActivityIndicator size="large" color={colors.ink} /></FormScreen>;
  if (!goal) return <MissingGoal />;
  const open = (pathname: "/goal/[id]/edit" | "/goal/[id]/deposit") => router.push({ pathname, params: { id } });

  return (
    <FormScreen
      title={goal.name}
      subtitle={outlook(goal)}
      action={<Button variant="link" label="Modifier" onPress={() => open("/goal/[id]/edit")} />}
      footer={isReached(goal) ? null : <Button label="Noter un versement" onPress={() => open("/goal/[id]/deposit")} />}
    >
      <Band>
        <View style={styles.visual}>
          <FillingBox value={shareOf(goal)} />
          <Text style={styles.percent}>{percentOf(goal)}&nbsp;%</Text>
        </View>
      </Band>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  visual: { alignItems: "center" },
  percent: { ...type.amount, color: colors.ink },
});
