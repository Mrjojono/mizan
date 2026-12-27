import { StyleSheet, Text, View } from "react-native";
import { Bar } from "@/components/ui/Bar";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { currentMonth, monthYear } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { PressableScale } from "@/motion";
import { colors, space, type } from "@/theme";
import { isLate, isReached, percentOf, readyOn, shareOf, type Goal } from "../goals";
import { goalIcon } from "./kinds";

export function statusOf(goal: Goal) {
  if (isReached(goal)) return "Atteint";
  const now = currentMonth();
  if (isLate(goal, now)) return "Date dépassée, à repousser";
  const ready = readyOn(goal, now);
  return ready ? `Prêt en ${monthYear(ready)}` : "Sans date";
}

/** Un objectif : ce qui est déjà là, et quand il sera prêt. */
export function GoalRow({ goal, index, onPress }: { goal: Goal; index: number; onPress: () => void }) {
  const Icon = goalIcon(goal.name);
  const amounts = `${formatFcfa(goal.saved)} sur ${formatFcfa(goal.target)}`;
  const percent = `${percentOf(goal)}\u00A0%`;
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={[goal.name, percent, amounts, statusOf(goal)].join(", ")}
      style={styles.row}
    >
      <RoundIcon tone="good" icon={(p) => <Icon {...p} />} />
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={[styles.name, styles.shrink]}>{goal.name}</Text>
          <Text style={styles.name}>{percent}</Text>
        </View>
        <Bar value={shareOf(goal)} color={colors.lagoon} index={index} />
        <Text style={styles.detail}>
          {amounts}
          {"\n"}
          {statusOf(goal)}
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: space.md },
  body: { flex: 1, gap: space.sm },
  line: { flexDirection: "row", justifyContent: "space-between", gap: space.md },
  name: { ...type.bodyBold, color: colors.ink },
  shrink: { flexShrink: 1 },
  detail: { ...type.small, color: colors.muted },
});
