import { useEffect, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path } from "react-native-svg";
import { asImage } from "@/lib/accessibility";
import { spring } from "@/motion/tokens";
import { colors } from "@/theme";
import { Basket, Money } from "./art";
import { ARM, BalancePan, H, PIVOT, W } from "./BalancePan";

const MAX_TILT = 9;

/** Positif : ce qui sort pèse plus lourd, le plateau de droite descend. */
export function tiltFromAmounts(moneyIn: number, moneyOut: number) {
  const total = moneyIn + moneyOut;
  if (total <= 0) return 0;
  const tilt = ((moneyOut - moneyIn) / total) * 90;
  return Math.max(-MAX_TILT, Math.min(MAX_TILT, tilt));
}

type Props = {
  tilt?: number;
  size?: number;
  left?: ReactNode;
  right?: ReactNode;
  /** Taille des objets, entre 0.7 et 1.1, pour montrer qui pèse le plus. */
  leftScale?: number;
  rightScale?: number;
  ink?: string;
  leftColor?: string;
  rightColor?: string;
  loading?: boolean;
  /** Dit le résultat, par exemple « Vos dépenses dépassent vos revenus ». */
  label: string;
};

export function AnimatedBalance({
  tilt = 0,
  size = 310,
  left = <Money size={120} />,
  right = <Basket size={100} />,
  leftScale = 1,
  rightScale = 1,
  ink = colors.ink,
  leftColor = colors.lagoon,
  rightColor = colors.saffron,
  loading = false,
  label,
}: Props) {
  const k = size / W;
  const angle = useSharedValue(0);
  const landed = useSharedValue(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (loading) {
      if (reduced) return;
      const ease = { duration: 1200, easing: Easing.inOut(Easing.sin) };
      angle.set(withRepeat(withSequence(withTiming(7, ease), withTiming(-7, ease)), -1, true));
      return () => cancelAnimation(angle);
    }
    // La première fois, on attend que les objets soient posés.
    const wait = landed.get() ? 0 : 650;
    landed.set(true);
    angle.set(withDelay(wait, withSpring(tilt, spring.balance)));
  }, [angle, landed, loading, reduced, tilt]);

  const beam = useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.get()}deg` }] }));

  return (
    <View
      {...asImage(label)}
      needsOffscreenAlphaCompositing
      style={{ width: size, height: H * k }}
    >
      <Svg width={size} height={H * k} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
        <Path d="M170 26V226M132 228h76" stroke={ink} strokeWidth={7} strokeLinecap="round" fill="none" />
      </Svg>
      <Animated.View
        style={[StyleSheet.absoluteFill, { transformOrigin: [PIVOT.x * k, PIVOT.y * k, 0] }, beam]}
      >
        <Svg width={size} height={52 * k} viewBox={`0 0 ${W} 52`} style={StyleSheet.absoluteFill}>
          <Path d="M66 26h208" stroke={ink} strokeWidth={8} strokeLinecap="round" />
        </Svg>
        <BalancePan x={PIVOT.x - ARM} k={k} angle={angle} ink={ink} color={leftColor} delay={100} scale={leftScale}>
          {left}
        </BalancePan>
        <BalancePan x={PIVOT.x + ARM} k={k} angle={angle} ink={ink} color={rightColor} delay={320} scale={rightScale}>
          {right}
        </BalancePan>
      </Animated.View>
      <Svg width={size} height={52 * k} viewBox={`0 0 ${W} 52`} style={StyleSheet.absoluteFill}>
        <Circle cx={170} cy={26} r={10} fill={ink} />
        <Circle cx={170} cy={26} r={4} fill={colors.saffron} />
      </Svg>
    </View>
  );
}
