import { StyleSheet, Text, View } from "react-native";
import { Minus, Plus } from "lucide-react-native";
import { addMonths, monthsBetween, monthYear, type YearMonth } from "@/lib/dates";
import { capitalize } from "@/lib/words";
import { haptic } from "@/motion";
import { colors, space, touchTarget, type } from "@/theme";
import { IconButton } from "./IconButton";

type Props = { label: string; value: YearMonth; min: YearMonth; onChange: (value: YearMonth) => void };

/** Choix d'un mois, un appui par mois : pas de calendrier à ouvrir. */
export function MonthStepper({ label, value, min, onChange }: Props) {
  const move = (count: number) => {
    const next = addMonths(value, count);
    if (monthsBetween(min, next) < 0) return haptic.error();
    onChange(next);
  };
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <IconButton filled label="Un mois plus tôt" onPress={() => move(-1)}>
          <Minus size={22} color={colors.ink} />
        </IconButton>
        <Text accessibilityLiveRegion="polite" style={styles.value}>
          {capitalize(monthYear(value))}
        </Text>
        <IconButton filled label="Un mois plus tard" onPress={() => move(1)}>
          <Plus size={22} color={colors.ink} />
        </IconButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.sm },
  label: { ...type.small, color: colors.ink },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: touchTarget },
  value: { ...type.title3, color: colors.ink },
});
