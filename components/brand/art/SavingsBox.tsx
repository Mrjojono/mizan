// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Circle, Path, Rect } from "react-native-svg";
import type { ArtProps } from "./types";

export function SavingsBox({ size = 96, title }: ArtProps) {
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
      <Rect x="-35" y="-52" width="70" height="52" rx="5" fill="#C4743A" />
      <Path d="M-35 -35h70M-35 -18h70" fill="none" stroke="#9A5426" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M-20 -28h9M12 -10h12M-26 -9h7M18 -27h6" fill="none" stroke="#E09A5C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="-41" y="-62" width="82" height="13" rx="5" fill="#9A5426" />
      <Rect x="-17" y="-59.5" width="34" height="5" rx="2.500" fill="#1A1446" />
      <Path d="M-7.5 -28v-5a7.5 7.5 0 0 1 15 0v5" fill="none" stroke="#1A1446" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="-12" y="-29" width="24" height="19" rx="4.500" fill="#FFC531" />
      <Circle cx="0" cy="-21" r="2.8" fill="#1A1446" />
      <Path d="M0 -20v5" fill="none" stroke="#1A1446" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
