// Généré par scripts/brand/build.py. Ne pas modifier à la main.
import Svg, { Circle, Path, Rect } from "react-native-svg";
import type { ArtProps } from "./types";

export function Basket({ size = 96, title }: ArtProps) {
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
      <Path d="M-9 -30L-24 -78" stroke="#E2A24C" strokeWidth="13" strokeLinecap="round" />
      <Path d="M-22 -66l7 -4M-19 -56l7 -4M-15 -46l7 -4" fill="none" stroke="#A8671E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M12 -34C2 -52 8 -70 16 -76C27 -68 30 -50 22 -34z" fill="#4FAF7C" />
      <Path d="M17 -36L17 -66M17 -52l6 -6M17 -46l-6 -6" fill="none" stroke="#2F8458" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M-8 -34V-66l4 -3 4 3 4 -3 4 3V-34z" fill="#FFFFFF" stroke="#1A1446" strokeWidth="1.6" />
      <Path d="M-4 -58h9M-4 -52h9M-4 -46h6" fill="none" stroke="#1A1446" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="31" cy="-41" r="11" fill="#E0604F" />
      <Path d="M27 -51l4 3 4 -3" fill="none" stroke="#2F8458" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M-42 -36H44L36 -4a5 5 0 0 1 -5 4H-29a5 5 0 0 1 -5 -4z" fill="#C4743A" />
      <Path d="M-37 -24H39M-35 -12H37" fill="none" stroke="#9A5426" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M-26 -34l5 33M-10 -34l2 33M6 -34v33M22 -34l-3 33M34 -34l-5 33" fill="none" stroke="#E09A5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="-46" y="-40" width="94" height="9" rx="4.500" fill="#9A5426" />
    </Svg>
  );
}
