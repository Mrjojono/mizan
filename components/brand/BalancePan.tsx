import { useEffect, type ReactNode } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { spring } from "@/motion/tokens";

// Repère du dessin : 340 x 236, pivot au centre du fléau.
export const W = 340;
export const H = 236;
export const PIVOT = { x: 170, y: 26 };
export const ARM = 104;
export const DROP = 104;
const PAN = 144;

type PanProps = {
  x: number;
  k: number;
  angle: SharedValue<number>;
  ink: string;
  color: string;
  delay: number;
  scale: number;
  children: ReactNode;
};

/** Un plateau : ses fils, l'objet qui tombe dedans, sa coupe. */
export function BalancePan({ x, k, angle, ink, color, delay, scale, children }: PanProps) {
  const fall = useSharedValue(0);
  const height = DROP + 36;

  useEffect(() => {
    fall.set(withDelay(delay, withSpring(1, spring.drop)));
  }, [delay, fall]);

  // Le plateau tourne en sens inverse du fléau : il reste toujours à l'horizontale.
  const level = useAnimatedStyle(() => ({ transform: [{ rotate: `${-angle.get()}deg` }] }));
  const dropping = useAnimatedStyle(() => ({
    opacity: Math.min(1, fall.get() * 2),
    transform: [{ translateY: (1 - fall.get()) * -46 * k }, { scale: k * scale }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: (x - PAN / 2) * k,
          top: PIVOT.y * k,
          width: PAN * k,
          height: height * k,
          transformOrigin: [(PAN / 2) * k, 0, 0],
        },
        level,
      ]}
    >
      <Svg width={PAN * k} height={height * k} viewBox={`0 0 ${PAN} ${height}`} style={StyleSheet.absoluteFill}>
        <Path d={`M18 ${DROP}L72 0L126 ${DROP}`} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" fill="none" />
      </Svg>
      <Animated.View
        style={[styles.object, { bottom: (height - DROP) * k, transformOrigin: "bottom" }, dropping]}
      >
        {children}
      </Animated.View>
      <Svg width={PAN * k} height={height * k} viewBox={`0 0 ${PAN} ${height}`} style={StyleSheet.absoluteFill}>
        <Path d={`M11 ${DROP}h122a61 30 0 0 1 -122 0z`} fill={color} />
        <Path d={`M11 ${DROP}h122`} stroke={ink} strokeWidth={5} strokeLinecap="round" />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  object: { position: "absolute", left: -40, right: -40, alignItems: "center" },
});
