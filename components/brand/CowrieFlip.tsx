import { useEffect, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import { spring } from "@/motion/tokens";
import { Cowrie, CowrieBack } from "./art";

type Props = {
  revealed: boolean;
  size?: number;
  delay?: number;
  /** Le cauri gagné. Par défaut le cauri naturel. */
  face?: ReactNode;
  label?: string;
};

/** Le cauri se retourne : le dos cache, la fente révèle. */
export function CowrieFlip({ revealed, size = 64, delay = 0, face, label }: Props) {
  const turn = useSharedValue(revealed ? 1 : 0);

  useEffect(() => {
    turn.set(withDelay(revealed ? delay : 0, withSpring(revealed ? 1 : 0, spring.reward)));
  }, [delay, revealed, turn]);

  const back = useAnimatedStyle(() => ({
    opacity: turn.get() < 0.5 ? 1 : 0,
    transform: [{ perspective: 600 }, { rotateY: `${turn.get() * 180}deg` }],
  }));
  const front = useAnimatedStyle(() => ({
    opacity: turn.get() < 0.5 ? 0 : 1,
    transform: [
      { perspective: 600 },
      { rotateY: `${(turn.get() - 1) * 180}deg` },
      { scale: interpolate(turn.get(), [0, 0.5, 1], [1, 1.18, 1]) },
    ],
  }));

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label ?? (revealed ? "Cauri gagné" : "Cauri à gagner")}
      style={{ width: size, height: size * 1.25 }}
    >
      <Animated.View style={[StyleSheet.absoluteFill, back]}>
        <CowrieBack size={size} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, front]}>{face ?? <Cowrie size={size} />}</Animated.View>
    </View>
  );
}
