import { View } from "react-native";
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import { asImage } from "@/lib/accessibility";
import { SLIDES, STEPS } from "../content";
import { styles } from "./Dots.styles";

export function Dots({ progress, index }: { progress: SharedValue<number>; index: number }) {
  return (
    <View {...asImage(`Page ${index + 1} sur ${SLIDES.length}`)} style={styles.row}>
      {STEPS.map((step) => (
        <Dot key={step} step={step} progress={progress} />
      ))}
    </View>
  );
}

function Dot({ step, progress }: { step: number; progress: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const near = Math.max(0, 1 - Math.abs(progress.get() - step));
    return {
      opacity: interpolate(near, [0, 1], [0.2, 1]),
      transform: [{ scale: interpolate(near, [0, 1], [0.8, 1.2]) }],
    };
  });
  return <Animated.View style={[styles.dot, style]} />;
}
