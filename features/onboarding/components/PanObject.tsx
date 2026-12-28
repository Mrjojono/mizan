import { useEffect, type ReactNode } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  type DerivedValue,
} from "react-native-reanimated";
import { duration, easing, spring } from "@/motion";
import { PAN } from "./stage";

type Props = { shown: boolean; k: number; shape: DerivedValue<number>; delay?: number; children: ReactNode };

/** Objet posé dans un plateau : tombe quand il arrive, remonte quand il part. */
export function PanObject({ shown, k, shape, delay = 0, children }: Props) {
  const placed = useSharedValue(0);

  useEffect(() => {
    placed.set(shown ? withDelay(delay, withSpring(1, spring.drop)) : withTiming(0, { duration: duration.enter, easing: easing.soft }));
  }, [delay, placed, shown]);

  const style = useAnimatedStyle(() => ({
    // Caché tant que les fils n'ont pas la place de le porter.
    opacity: Math.min(1, placed.get() * 1.4) * interpolate(shape.get(), [0.7, 1], [0, 1], "clamp"),
    transform: [{ translateY: (1 - placed.get()) * -34 * k }, { scale: 0.9 + placed.get() * 0.1 }],
  }));

  return <Animated.View style={[styles.object, { bottom: (PAN.h - PAN.y - 105) * k }, style]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  object: { position: "absolute", left: 0, right: 0, alignItems: "center" },
});
