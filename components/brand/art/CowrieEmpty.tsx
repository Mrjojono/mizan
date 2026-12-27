// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function CowrieEmpty({ size = 96, title }: ArtProps) {
  return (
    <Svg
      width={size}
      height={size * 1.25}
      viewBox="-16 -20 32 40"
      accessible={!!title}
      accessibilityLabel={title}
      accessibilityElementsHidden={!title}
      importantForAccessibility={title ? "yes" : "no-hide-descendants"}
    >
      <Path d="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z" fill="none" stroke="#8480A0" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
    </Svg>
  );
}
