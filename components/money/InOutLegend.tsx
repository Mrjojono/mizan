import { StyleSheet, Text, View } from "react-native";
import { formatFcfa } from "@/lib/money";
import { colors, radius, space, type } from "@/theme";

function Amount({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <View accessible style={styles.item}>
      <View style={styles.head}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{formatFcfa(value)}</Text>
    </View>
  );
}

/** Ce qui entre à gauche, ce qui sort à droite, comme les plateaux. */
export function InOutLegend({ moneyIn, moneyOut, period }: { moneyIn: number; moneyOut: number; period: string }) {
  return (
    <View style={styles.row}>
      <Amount color={colors.lagoon} label={`Entré ${period}`} value={moneyIn} />
      <Amount color={colors.saffron} label={`Sorti ${period}`} value={moneyOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: space.md },
  item: { gap: 2 },
  head: { flexDirection: "row", alignItems: "center", gap: space.sm },
  dot: { width: 12, height: 12, borderRadius: radius.full },
  label: { ...type.small, color: colors.ink },
  value: { ...type.title2, color: colors.ink },
});
