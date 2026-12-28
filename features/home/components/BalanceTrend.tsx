import { useEffect } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import Svg, { Line, Path } from "react-native-svg";
import { scheduleOnRN } from "react-native-worklets";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { duration, easing, haptic } from "@/motion";
import { colors, space, type } from "@/theme";
import type { DailyBalanceDto } from "@/types/analytics";
import { nearestDay, trendOf } from "../trend";

const HEIGHT = 112;
const PAD = 8;
const DRAW_MS = 1100;
const AnimatedPath = Animated.createAnimatedComponent(Path);

type Props = { days: DailyBalanceDto[]; /** Jour touché, null quand le doigt se lève. */ onPick: (index: number | null) => void };

/** Le solde jour après jour : la courbe se dessine, puis se parcourt du doigt. */
export function BalanceTrend({ days, onPick }: Props) {
  const width = useWindowDimensions().width - 2 * space.lg;
  const { points, line, area, length, zero } = trendOf(days, width, HEIGHT, PAD);
  const last = days.length - 1;
  const drawn = useSharedValue(0);
  const picked = useSharedValue(last);
  const touching = useSharedValue(0);

  useEffect(() => {
    drawn.set(withDelay(150, withTiming(1, { duration: DRAW_MS, easing: easing.soft })));
  }, [drawn]);
  useEffect(() => picked.set(last), [last, picked]);

  const pick = (index: number | null) => {
    if (index !== null) haptic.select();
    onPick(index);
  };

  // Un geste horizontal lit la courbe, un geste vertical laisse défiler la page.
  const scrub = Gesture.Pan()
    .activeOffsetX([-6, 6])
    .failOffsetY([-14, 14])
    .onStart(() => {
      touching.set(withTiming(1, { duration: duration.press }));
      scheduleOnRN(pick, picked.get());
    })
    .onUpdate(({ x }) => {
      const index = nearestDay(x, width, PAD, last + 1);
      if (index === picked.get()) return;
      picked.set(index);
      scheduleOnRN(pick, index);
    })
    .onFinalize((_event, started) => {
      if (!started) return;
      touching.set(withTiming(0, { duration: duration.exit }));
      picked.set(last);
      scheduleOnRN(pick, null);
    });

  const stroke = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - drawn.get()) }));
  const wash = useAnimatedProps(() => ({ fillOpacity: 0.14 * Math.max(0, drawn.get() * 2 - 1) }));
  const dot = useAnimatedStyle(() => {
    const { x, y } = points[picked.get()] ?? points[last];
    return { opacity: Math.max(0, drawn.get() * 5 - 4), transform: [{ translateX: x - 6 }, { translateY: y - 6 }, { scale: 1 + touching.get() * 0.35 }] };
  });
  const guide = useAnimatedStyle(() => ({
    opacity: touching.get(),
    transform: [{ translateX: (points[picked.get()] ?? points[last]).x }],
  }));

  const lowest = Math.min(...days.map(({ balance }) => balance));
  const label = `Solde du mois, de ${formatFcfa(days[0].balance)} à ${formatFcfa(days[last].balance)}, au plus bas ${formatFcfa(lowest)}`;

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label}>
      <GestureDetector gesture={scrub}>
        <View collapsable={false} style={{ width, height: HEIGHT }}>
          <Animated.View style={[styles.guide, guide]} />
          <Svg width={width} height={HEIGHT}>
            <AnimatedPath d={area} fill={colors.lagoon} animatedProps={wash} />
            {zero === null ? null : <Line x1={PAD} x2={width - PAD} y1={zero} y2={zero} stroke={colors.border} strokeWidth={1.5} strokeDasharray="6 4" />}
            <AnimatedPath d={line} fill="none" stroke={colors.lagoon} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[length, length]} animatedProps={stroke} />
          </Svg>
          <Animated.View style={[styles.dot, dot]} />
        </View>
      </GestureDetector>
      <View style={styles.ends}>
        <Text style={styles.end}>{dayLabel(new Date(days[0].date))}</Text>
        {zero === null ? null : <Text style={styles.end}>Pointillés : zéro</Text>}
        <Text style={styles.end}>Aujourd’hui</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  guide: { position: "absolute", left: -0.75, width: 1.5, height: HEIGHT, backgroundColor: colors.line },
  dot: { position: "absolute", width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: colors.white, backgroundColor: colors.ink },
  ends: { flexDirection: "row", justifyContent: "space-between" },
  end: { ...type.small, color: colors.muted },
});
