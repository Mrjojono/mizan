import { StyleSheet, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { cowriePath } from "./art";

const TONES = { on: { paper: "#E0705F", mark: "#B84A3B" }, off: { paper: "#D9D6E4", mark: "#8480A0" } };

/** Billet à plat, plein ou vide. Prend la largeur de sa case. */
export function Bill({ on }: { on: boolean }) {
  const { paper, mark } = TONES[on ? "on" : "off"];
  return (
    <View style={styles.bill}>
      <Svg width="100%" height="100%" viewBox="-32 -17.5 64 35">
        <Rect x={-31} y={-16.5} width={62} height={33} rx={3} fill={paper} />
        <Rect x={-28} y={-13.5} width={56} height={27} rx={1.5} fill="none" stroke="#FFFFFF" strokeWidth={1.2} opacity={0.65} />
        <Circle r={8} fill="#FFFFFF" opacity={0.9} />
        <Path d={cowriePath} fill={mark} fillRule="evenodd" transform="rotate(20) scale(0.34)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({ bill: { width: "100%", aspectRatio: 64 / 35 } });
