// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Ellipse, Path } from "react-native-svg";
import type { ArtProps } from "./types";

export function CowrieBack({ size = 96, title }: ArtProps) {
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
      <Path d="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z" fill="#F6DC9A" stroke="#1A1446" strokeWidth="1.8" strokeLinejoin="round" />
      <Ellipse cx="0" cy="-0.5" rx="8.2" ry="11.5" fill="#E0A94A" />
      <Ellipse cx="0" cy="-0.5" rx="6" ry="9" fill="#EDBE63" />
      <Path d="M-4.5 -7C-3.6 -9.6 -1.8 -11 0.2 -11.2" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}
