import { StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";
import { cowriePath } from "./art";

// Position en part de l'écran, angle, taille. Les cauris restent sur les bords, loin du texte.
const SPOTS = [
  [0.3, 0.02, -14, 1.3],
  [0.64, 0.015, 24, 1.3],
  [0.97, 0.18, 16, 2],
  [0, 0.38, 12, 1.6],
  [0.98, 0.5, -20, 1.5],
  [0.01, 0.72, -12, 2],
  [0.95, 0.82, 10, 1.7],
] as const;

/** Semis de cauris en fond d'un écran de couleur. Purement décoratif. */
export function CowrieScatter({ color }: { color: string }) {
  const { width, height } = useWindowDimensions();

  return (
    <Svg
      width={width}
      height={height}
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {SPOTS.map(([x, y, angle, scale]) => (
        <Path
          key={`${x}-${y}`}
          d={cowriePath}
          fill={color}
          fillRule="evenodd"
          transform={`translate(${x * width} ${y * height}) rotate(${angle}) scale(${scale})`}
        />
      ))}
    </Svg>
  );
}
