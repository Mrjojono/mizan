// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { G, Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function MarkOnSaffron({ size = 96, title }: ArtProps) {
  return (
    <Svg
      width={size}
      height={size * 1.0}
      viewBox="0 0 96 96"
      accessible={!!title}
      accessibilityLabel={title}
      accessibilityElementsHidden={!title}
      importantForAccessibility={title ? "yes" : "no-hide-descendants"}
    >
      <G>
        <Path d="M10 58h36a18 18 0 0 1-36 0z" fill="#14B4C0" />
        <Path d="M50 58h36a18 18 0 0 1-36 0z" fill="#FFFFFF" />
        <Path d="M10 56L28 16L48 56L68 16L86 56" fill="none" stroke="#1A1446" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </G>
    </Svg>
  );
}
