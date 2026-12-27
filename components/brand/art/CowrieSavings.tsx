// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function CowrieSavings({ size = 96, title }: ArtProps) {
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
      <Path d="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z" fill="#14B4C0" stroke="#1A1446" strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M-0.5 -14C-7 -13 -8.5 -6 -8.2 0C-8 7 -5 13 0.5 13.5C6 12.5 7.5 6 7.3 0C7 -7 5 -13 -0.5 -14z" fill="#8ADDE3" />
      <Path d="M0 -16C-4.5 -8 -4 7 0.8 15.5C2.6 7 2.8 -8 0 -16z" fill="#1A1446" />
      <Path d="M-3.6 -10.8l-3.2 0.5M2.6 -10.8l3.2 0.5M-3.8 -7.2l-3.2 0.3M2.8 -7.2l3.2 0.3M-3.9 -3.6l-3.2 0.2M2.9 -3.6l3.2 0.2M-4.1 0l-3.2 -0M3.1 0l3.2 -0M-3.9 3.6l-3.2 -0.2M2.9 3.6l3.2 -0.2M-3.8 7.2l-3.2 -0.3M2.8 7.2l3.2 -0.3M-3.6 10.8l-3.2 -0.5M2.6 10.8l3.2 -0.5" fill="none" stroke="#006B75" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}
