// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Circle, Path, Rect } from "react-native-svg";
import type { ArtProps } from "./types";

export function Phone({ size = 96, title }: ArtProps) {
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
      <Rect x="-21" y="-76" width="42" height="76" rx="8" fill="#1A1446" />
      <Rect x="-17" y="-70" width="34" height="60" rx="3" fill="#DDF4F5" />
      <Path d="M-7 -41l5 6 10 -12" fill="none" stroke="#006B75" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="0" cy="-5" r="2" fill="#FFFFFF" />
    </Svg>
  );
}
