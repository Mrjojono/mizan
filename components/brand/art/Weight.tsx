// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function Weight({ size = 96, title }: ArtProps) {
  return (
    <Svg
      width={size}
      height={size * 0.9}
      viewBox="-50 -86 100 90"
      accessible={!!title}
      accessibilityLabel={title}
      accessibilityElementsHidden={!title}
      importantForAccessibility={title ? "yes" : "no-hide-descendants"}
    >
      <Path d="M-9 -50a9 9 0 1 1 18 0" fill="none" stroke="#5C5875" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M-22 -46H22L34 -5a4 4 0 0 1 -4 5H-30a4 4 0 0 1 -4 -5z" fill="#5C5875" />
    </Svg>
  );
}
