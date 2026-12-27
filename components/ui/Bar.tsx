import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { duration, easing, stagger } from "@/motion/tokens";
import { colors, radius } from "@/theme";

type Props = { /** Entre 0 et 1. */ value: number; color?: string; index?: number };

/** Barre qui se remplit une fois, de gauche à droite. */
export function Bar({ value, color = colors.saffron, index = 0 }: Props) {
  const filled = useSharedValue(0);
  const target = Math.max(0, Math.min(1, value));

  useEffect(() => {
    const delay = Math.min(index, stagger.max) * stagger.step;
    filled.set(withDelay(delay, withTiming(target, { duration: duration.data, easing: easing.enter })));
  }, [filled, index, target]);

  const fill = useAnimatedStyle(() => ({ width: `${filled.get() * 100}%` }));

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { backgroundColor: color }, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexGrow: 1, height: 8, maxHeight: 8, overflow: "hidden", borderRadius: radius.full, backgroundColor: colors.mist },
  fill: { height: "100%", borderRadius: radius.full },
});
