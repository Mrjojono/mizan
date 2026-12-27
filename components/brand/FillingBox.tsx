import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { asImage } from "@/lib/accessibility";
import { duration, easing } from "@/motion/tokens";
import { colors } from "@/theme";

const W = 240;
const H = 172;
const PANE = { x: 46, y: 64, width: 148, height: 88 };
const COLUMNS = 7;
const ROWS = 8;

/** Pièces posées en quinconce, du bas vers le haut, selon la part remplie. */
const coins = Array.from({ length: ROWS * COLUMNS }, (_, i) => {
  const row = Math.floor(i / COLUMNS);
  return { x: 15 + (i % COLUMNS) * 19 + (row % 2) * 9, y: PANE.height - 6 - row * 12 };
});

type Props = { /** Entre 0 et 1. */ value: number; size?: number };

/** Tirelire à vitre : les pièces montent jusqu'à la part déjà mise de côté. */
export function FillingBox({ value, size = W }: Props) {
  const k = size / W;
  const share = Math.max(0, Math.min(1, value));
  const shown = share === 0 ? 0 : Math.max(COLUMNS, Math.round(share * coins.length));
  const rise = useSharedValue(1);

  useEffect(() => {
    rise.set(withDelay(200, withTiming(0, { duration: duration.data, easing: easing.enter })));
  }, [rise]);

  const pile = useAnimatedStyle(() => ({ transform: [{ translateY: rise.get() * PANE.height * k }] }));
  const pane = { left: PANE.x * k, top: PANE.y * k, width: PANE.width * k, height: PANE.height * k };

  return (
    <View {...asImage(`Tirelire remplie à ${Math.round(share * 100)} %`)} style={{ width: size, height: H * k }}>
      <Svg width={size} height={H * k} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
        <Rect x={26} y={44} width={188} height={122} rx={12} fill="#C4743A" />
        <Path d="M26 86h188M26 126h188" stroke="#9A5426" strokeWidth={3} />
        <Rect x={14} y={30} width={212} height={24} rx={9} fill="#9A5426" />
        <Rect x={82} y={35} width={76} height={8} rx={4} fill={colors.ink} />
      </Svg>
      <View style={[styles.pane, pane, { borderRadius: 10 * k }]}>
        <Animated.View style={[StyleSheet.absoluteFill, pile]}>
          <Svg width={pane.width} height={pane.height} viewBox={`0 0 ${PANE.width} ${PANE.height}`}>
            {coins.slice(0, shown).map((coin) => (
              <Circle key={`${coin.x}-${coin.y}`} cx={coin.x} cy={coin.y} r={10} fill="#FFC531" stroke="#D98E04" strokeWidth={2} />
            ))}
          </Svg>
        </Animated.View>
      </View>
      <Svg width={size} height={H * k} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
        <Rect {...PANE} rx={10} fill="none" stroke="#9A5426" strokeWidth={5} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  pane: { position: "absolute", overflow: "hidden", backgroundColor: colors.white },
});
