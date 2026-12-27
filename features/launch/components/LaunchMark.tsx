import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedProps, useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { colors } from "@/theme";
import { CUP, MARK } from "./launchShape";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const M = "M10 56L28 16L48 56L68 16L86 56";
/** Longueur du tracé : un seul trait, qu'on dévoile. */
const LENGTH = 178;

type Props = { stroke: SharedValue<number>; leftCup: SharedValue<number>; rightCup: SharedValue<number> };

/** Le M se dessine d'un trait, puis ses deux coupes viennent se poser. */
export function LaunchMark({ stroke, leftCup, rightCup }: Props) {
  const line = useAnimatedProps(() => ({
    strokeDashoffset: (1 - stroke.get()) * LENGTH,
    strokeOpacity: stroke.get() > 0 ? 1 : 0,
  }));

  return (
    <View style={styles.mark}>
      <Cup arrival={leftCup} x={28} color={colors.lagoon} />
      <Cup arrival={rightCup} x={CUP.x} color={colors.saffronSoft} />
      <Svg width={MARK} height={MARK} viewBox="0 0 96 96" style={StyleSheet.absoluteFill}>
        <AnimatedPath
          animatedProps={line}
          d={M}
          fill="none"
          stroke={colors.ink}
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={[LENGTH, LENGTH]}
        />
      </Svg>
    </View>
  );
}

function Cup({ arrival, x, color }: { arrival: SharedValue<number>; x: number; color: string }) {
  const k = MARK / 96;
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, arrival.get() * 1.6),
    transform: [{ translateY: (1 - arrival.get()) * 22 }, { scale: 0.6 + arrival.get() * 0.4 }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: [x * k, CUP.y * k, 0] }, style]}>
      <Svg width={MARK} height={MARK} viewBox="0 0 96 96">
        <Path d={`M${x - 18} 58h36a18 18 0 0 1-36 0z`} fill={color} />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ mark: { width: MARK, height: MARK } });
