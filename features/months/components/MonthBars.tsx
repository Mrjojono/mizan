import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { monthName } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { capitalize } from "@/lib/words";
import { duration, haptic, PressableScale, easing, stagger } from "@/motion";
import { colors, space, type } from "@/theme";
import { heights, type MonthFlow } from "../months";

const HEIGHT = 160;
const shortName = (month: number) => {
  const name = capitalize(monthName(month));
  return name.length > 5 ? name.slice(0, name.startsWith("Jui") ? 4 : 3) : name;
};

/** Barre qui monte une fois. L'échelle verticale évite de recalculer la mise en page. */
function Column({ value, color, index }: { value: number; color: string; index: number }) {
  const grown = useSharedValue(0);
  useEffect(() => {
    grown.set(withDelay(index * stagger.step, withTiming(value, { duration: duration.data, easing: easing.enter })));
  }, [grown, index, value]);
  const style = useAnimatedStyle(() => ({ height: Math.max(3, grown.get() * HEIGHT) }));
  return <Animated.View style={[styles.column, { backgroundColor: color }, style]} />;
}

/** Entré et sorti, mois par mois. Toucher un mois montre son détail. */
export function MonthBars({ flows, selected, onSelect }: { flows: MonthFlow[]; selected: number; onSelect: (index: number) => void }) {
  const scale = heights(flows);
  return (
    <View style={styles.chart}>
      {flows.map(({ month, moneyIn, moneyOut }, index) => (
        <PressableScale
          key={`${month.year}-${month.month}`}
          accessibilityLabel={`${capitalize(monthName(month.month))}, entré ${formatFcfa(moneyIn)}, sorti ${formatFcfa(moneyOut)}`}
          accessibilityState={{ selected: index === selected }}
          onPress={() => {
            haptic.select();
            onSelect(index);
          }}
          style={styles.month}
        >
          <View style={[styles.columns, index !== selected && styles.faded]}>
            <Column value={scale[index].moneyIn} color={colors.lagoon} index={index} />
            <Column value={scale[index].moneyOut} color={colors.saffron} index={index} />
          </View>
          <Text style={[styles.name, index === selected && styles.nameOn]}>{shortName(month.month)}</Text>
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { flexDirection: "row", gap: space.sm },
  month: { flex: 1, alignItems: "center", gap: space.sm },
  columns: { height: HEIGHT, flexDirection: "row", alignItems: "flex-end", gap: 3 },
  faded: { opacity: 0.4 },
  column: { width: 16, borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  name: { ...type.small, color: colors.muted },
  nameOn: { ...type.small, fontFamily: type.bodyBold.fontFamily, color: colors.ink },
});
