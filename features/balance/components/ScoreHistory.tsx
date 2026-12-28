import { StyleSheet, Text, View } from "react-native";
import { Bar } from "@/components/ui/Bar";
import { Section } from "@/components/ui/Section";
import { monthName, parseMonth } from "@/lib/dates";
import { capitalize } from "@/lib/words";
import { colors, space, type } from "@/theme";
import type { ScoreHistoryItem } from "@/types/analytics";

const labelOf = (key: string) => {
  const month = parseMonth(key);
  return month ? capitalize(monthName(month.month)) : key;
};

/** Le score de chaque mois, sur la même échelle de 100. */
export function ScoreHistory({ history }: { history: ScoreHistoryItem[] }) {
  return (
    <Section title="Mois par mois">
      {history.map((item, index) => (
        <View key={item.month} accessible accessibilityLabel={`${labelOf(item.month)}, ${item.score} sur 100`} style={styles.row}>
          <Text style={styles.month}>{labelOf(item.month)}</Text>
          <Bar value={item.score / 100} color={colors.ink} index={index} />
          <Text style={styles.score}>{Math.round(item.score)}</Text>
        </View>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  month: { ...type.small, width: 78, color: colors.muted },
  score: { ...type.bodyBold, width: 32, textAlign: "right", color: colors.ink },
});
