import { interpolate } from "react-native-reanimated";

/**
 * Le M du logo et la balance ont la même structure : deux fils en « ^ » qui portent chacun une coupe.
 * On passe de l'un à l'autre avec `m` : 0 = le M, 1 = la balance.
 * Repère : 340 x 260.
 */
export const STAGE = { w: 340, h: 260 };
export const PIVOT = { x: 170, y: 36 };
export const ARM = 104;
/** Boîte d'un plateau, avec la pointe des fils en (72, 14). */
export const PAN = { w: 144, h: 170, x: 72, y: 14 };

const LOGO = { arm: 40, y: 72, half: 40, height: 84, cup: 38, depth: 38, stroke: 19 };
const SCALE = { arm: ARM, y: PIVOT.y, half: 54, height: 104, cup: 61, depth: 27, stroke: 2.6 };

function mix(m: number, key: keyof typeof LOGO) {
  "worklet";
  return interpolate(m, [0, 1], [LOGO[key], SCALE[key]]);
}

/** Avancement du défilement → forme : M, balance, balance, M. */
export function shapeAt(progress: number) {
  "worklet";
  return interpolate(progress, [0, 1, 2, 3], [0, 1, 1, 0], "clamp");
}

export function panPosition(m: number, side: -1 | 1) {
  "worklet";
  return { x: PIVOT.x + side * mix(m, "arm"), y: mix(m, "y") };
}

export function stringsPath(m: number) {
  "worklet";
  const half = mix(m, "half");
  const foot = PAN.y + mix(m, "height");
  return `M${PAN.x - half} ${foot}L${PAN.x} ${PAN.y}L${PAN.x + half} ${foot}`;
}

export function stringsWidth(m: number) {
  "worklet";
  return mix(m, "stroke");
}

export function cupPath(m: number) {
  "worklet";
  const cup = mix(m, "cup");
  const top = PAN.y + mix(m, "height") + interpolate(m, [0, 1], [4, 0]);
  return `M${PAN.x - cup} ${top}h${cup * 2}a${cup} ${mix(m, "depth")} 0 0 1 ${-cup * 2} 0z`;
}

/** Bord de la coupe : absent du logo, il apparaît avec la balance. */
export function rimPath(m: number) {
  "worklet";
  const cup = mix(m, "cup");
  return `M${PAN.x - cup} ${PAN.y + mix(m, "height")}h${cup * 2}`;
}
