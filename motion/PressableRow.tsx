import type { ReactNode } from "react";
import { Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { colors, space } from "@/theme";
import { duration, easing } from "./tokens";

type Props = Omit<PressableProps, "style" | "children"> & { children: ReactNode; style?: StyleProp<ViewStyle> };

/** Ligne ou bloc qui va d'un bord à l'autre : s'assombrit sous le doigt et recule à peine. */
export function PressableRow({ children, style, onPressIn, onPressOut, ...rest }: Props) {
  const pressed = useSharedValue(0);
  const shade = useAnimatedStyle(() => ({ opacity: pressed.get() * 0.06 }));
  const content = useAnimatedStyle(() => ({ transform: [{ scale: 1 - pressed.get() * 0.015 }] }));

  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      onPressIn={(e) => {
        pressed.set(withTiming(1, { duration: duration.press, easing: easing.enter }));
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.set(withTiming(0, { duration: duration.enter, easing: easing.enter }));
        onPressOut?.(e);
      }}
    >
      <Animated.View pointerEvents="none" style={[styles.shade, shade]} />
      <Animated.View style={[style, content]}>{children}</Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shade: {
    position: "absolute",
    top: -space.sm,
    bottom: -space.sm,
    left: -space.lg,
    right: -space.lg,
    backgroundColor: colors.ink,
    opacity: 0,
  },
});
