import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { asImage } from "@/lib/accessibility";
import { Enter } from "@/motion";
import { Cowrie, CowrieEmpty } from "./art";

const W = 330;
const H = 190;
const BEAD = 30;
const X = [22, 40, 290, 308];
const Y = [14, 190, 190, 14];

const curve = (points: number[], u: number) => {
  const v = 1 - u;
  return v ** 3 * points[0] + 3 * v * v * u * points[1] + 3 * v * u * u * points[2] + u ** 3 * points[3];
};

/** Collier : les cauris gagnés, puis la place de ceux qui manquent. */
export function Necklace({ count, total, size = 300 }: { count: number; total: number; size?: number }) {
  const k = size / W;
  const beads = Array.from({ length: total }, (_, i) => {
    const u = (i + 0.7) / (total + 0.4);
    return { x: curve(X, u), y: curve(Y, u) + 8, turn: (0.5 - u) * 110 };
  });

  return (
    <View {...asImage(`Collier, ${count} cauris sur ${total}`)} style={{ width: size, height: H * k }}>
      <Svg width={size} height={H * k} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
        <Path d="M22 14C40 190 290 190 308 14" fill="none" stroke="#9A5426" strokeWidth={4} strokeLinecap="round" />
      </Svg>
      {beads.map(({ x, y, turn }, i) => (
        <Enter
          key={x}
          index={i}
          style={{ position: "absolute", left: (x - BEAD / 2) * k, top: (y - (BEAD * 1.25) / 2) * k }}
        >
          <View style={{ transform: [{ rotate: `${turn}deg` }] }}>
            {i < count ? <Cowrie size={BEAD * k} /> : <CowrieEmpty size={BEAD * k} />}
          </View>
        </Enter>
      ))}
    </View>
  );
}
