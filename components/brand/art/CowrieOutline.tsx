// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function CowrieOutline({ size = 96, title }: ArtProps) {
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
      <Path d="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z" fill="none" stroke="#1A1446" strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M0 -13C-2.6 -6 -2.4 6 0.6 12.5" fill="none" stroke="#1A1446" strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M-3.6 -8.8l-3 0.5M2.6 -8.8l3 0.5M-3.9 -4.4l-3 0.2M2.9 -4.4l3 0.2M-4.1 0l-3 -0M3.1 0l3 -0M-3.9 4.4l-3 -0.2M2.9 4.4l3 -0.2M-3.6 8.8l-3 -0.5M2.6 8.8l3 -0.5" fill="none" stroke="#1A1446" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}
