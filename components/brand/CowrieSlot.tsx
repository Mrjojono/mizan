import Svg, { Path } from "react-native-svg";
import { colors } from "@/theme";

/** Place vide d'un cauri, lisible sur un fond coloré. */
export function CowrieSlot({ size }: { size: number }) {
  return (
    <Svg width={size} height={size * 1.25} viewBox="-16 -20 32 40">
      <Path
        d="M-1.5 -17.5C-9 -18.5 -13.5 -10 -13 -1C-12.5 9 -7.5 17 -1.5 16.5C0 15.5 1.5 15.5 3 16.5C9 16 13 8 12.5 -2C12 -11 8 -18 2 -17.5C1 -16.3 -0.5 -16.3 -1.5 -17.5z"
        fill="none"
        stroke={colors.ink}
        strokeWidth={2}
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
    </Svg>
  );
}
