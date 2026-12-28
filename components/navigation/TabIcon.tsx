import { useEffect } from "react";
import type { LucideIcon } from "lucide-react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { duration, spring } from "@/motion/tokens";

/** L'icône de l'onglet choisi s'enfonce puis revient. */
export function TabIcon({ Icon, color, focused }: { Icon: LucideIcon; color: string; focused: boolean }) {
  const scale = useSharedValue(1);
  useEffect(() => {
    if (focused) scale.set(withSequence(withTiming(0.8, { duration: duration.press }), withSpring(1, spring.release)));
  }, [focused, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <Animated.View style={style}>
      <Icon size={24} color={color} strokeWidth={focused ? 2.6 : 2} />
    </Animated.View>
  );
}
