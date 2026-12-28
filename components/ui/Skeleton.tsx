import { useEffect } from "react";
import { StyleSheet, View, type DimensionValue } from "react-native";
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { block, colors, radius, space, touchTarget } from "@/theme";

type Props = {
  /** Un grand montant en tête. */
  amount?: boolean;
  /** Une bande de couleur, là où viendra le dessin. */
  band?: boolean;
  rows?: number;
};

const Line = ({ width, height = 14 }: { width: DimensionValue; height?: number }) => (
  <View style={[styles.line, { width, height }]} />
);

/** La forme de l'écran pendant qu'il charge. Attend un instant : un chargement rapide ne clignote pas. */
export function Skeleton({ amount = false, band = false, rows = 3 }: Props) {
  const breath = useSharedValue(1);
  useEffect(() => {
    breath.set(withRepeat(withTiming(0.45, { duration: 900, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [breath]);
  const breathing = useAnimatedStyle(() => ({ opacity: breath.get() }));

  return (
    <Animated.View entering={FadeIn.delay(180).duration(220)} accessible accessibilityRole="progressbar" accessibilityLabel="Chargement">
      <Animated.View style={[styles.all, breathing]}>
        {amount ? (
          <View style={styles.texts}>
            <Line width="42%" />
            <Line width="64%" height={40} />
          </View>
        ) : null}
        {band ? <View style={styles.band} /> : null}
        {Array.from({ length: rows }, (_, i) => (
          <View key={i} style={styles.row}>
            <View style={styles.icon} />
            <View style={[styles.texts, styles.grow]}>
              <Line width={i % 2 ? "48%" : "62%"} />
              <Line width="34%" height={10} />
            </View>
          </View>
        ))}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  all: { gap: space.lg },
  texts: { gap: space.sm },
  grow: { flex: 1 },
  line: { borderRadius: radius.full, backgroundColor: colors.line },
  band: { ...block, height: 260, backgroundColor: colors.mist },
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  icon: { width: touchTarget, height: touchTarget, borderRadius: radius.full, backgroundColor: colors.mist },
});
