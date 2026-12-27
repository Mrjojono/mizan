import { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { duration, easing, stagger } from "./tokens";

type Props = {
  children: ReactNode;
  /** Rang dans la cascade. */
  index?: number;
  /** Attendre que les données soient là : false garde le bloc caché. */
  when?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Entrée d'un bloc ou d'une ligne : monte de 14 points en apparaissant.
 * Se joue une seule fois, et la place du bloc est réservée dès le départ.
 */
export function Enter({ children, index = 0, when = true, style }: Props) {
  const shown = useSharedValue(0);

  useEffect(() => {
    if (!when) return;
    const delay = Math.min(index, stagger.max) * stagger.step;
    shown.set(withDelay(delay, withTiming(1, { duration: duration.enter, easing: easing.enter })));
  }, [index, shown, when]);

  const animated = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ translateY: (1 - shown.get()) * 14 }],
  }));

  // Un seul calque pour le fondu : sinon Android laisse voir les dessins superposés.
  return (
    <Animated.View needsOffscreenAlphaCompositing style={[style, animated]}>
      {children}
    </Animated.View>
  );
}
