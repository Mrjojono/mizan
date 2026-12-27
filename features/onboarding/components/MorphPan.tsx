import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  useAnimatedProps,
  useAnimatedStyle,
  type DerivedValue,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { colors } from "@/theme";
import { PAN, cupPath, panPosition, rimPath, stringsPath, stringsWidth } from "./stage";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const LINE = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

type Props = {
  side: -1 | 1;
  k: number;
  shape: DerivedValue<number>;
  angle: SharedValue<number>;
  cupColor: string;
  children: ReactNode;
};

/** Un jambage du M, qui devient un plateau de la balance. */
export function MorphPan({ side, k, shape, angle, cupColor, children }: Props) {
  const place = useAnimatedStyle(() => {
    const { x, y } = panPosition(shape.get(), side);
    return {
      transform: [
        { translateX: (x - PAN.x) * k },
        { translateY: (y - PAN.y) * k },
        { rotate: `${-angle.get() * shape.get()}deg` },
      ],
    };
  });
  const strings = useAnimatedProps(() => ({
    d: stringsPath(shape.get()),
    strokeWidth: stringsWidth(shape.get()),
  }));
  const cup = useAnimatedProps(() => ({ d: cupPath(shape.get()) }));
  const rim = useAnimatedProps(() => ({
    d: rimPath(shape.get()),
    strokeOpacity: interpolate(shape.get(), [0.5, 1], [0, 1], "clamp"),
  }));

  const svg = { width: PAN.w * k, height: PAN.h * k, viewBox: `0 0 ${PAN.w} ${PAN.h}` };

  return (
    <Animated.View style={[styles.pan, { ...sizeOf(k), transformOrigin: [PAN.x * k, PAN.y * k, 0] }, place]}>
      <Svg {...svg} style={StyleSheet.absoluteFill}>
        <AnimatedPath {...LINE} animatedProps={strings} stroke={colors.ink} />
      </Svg>
      {children}
      <Svg {...svg} style={StyleSheet.absoluteFill}>
        <AnimatedPath animatedProps={cup} fill={cupColor} />
        <AnimatedPath animatedProps={rim} stroke={colors.ink} strokeWidth={5} strokeLinecap="round" />
      </Svg>
    </Animated.View>
  );
}

const sizeOf = (k: number) => ({ width: PAN.w * k, height: PAN.h * k });

const styles = StyleSheet.create({ pan: { position: "absolute", left: 0, top: 0 } });
