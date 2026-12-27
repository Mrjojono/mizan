import Svg, { Circle, Path, Rect } from "react-native-svg";
import { colors } from "@/theme";
import { AnimatedBalance } from "./AnimatedBalance";

const dashed = { fill: "none", strokeWidth: 3, strokeDasharray: "7 6", strokeLinecap: "round" } as const;

const MoneyPlace = () => (
  <Svg width={84} height={72} viewBox="0 0 84 72">
    <Rect x={8} y={6} width={68} height={34} rx={6} stroke={colors.lagoon} {...dashed} />
    <Circle cx={42} cy={54} r={15} stroke={colors.lagoon} {...dashed} />
  </Svg>
);

const BasketPlace = () => (
  <Svg width={92} height={76} viewBox="0 0 92 76">
    <Path d="M22 34a24 26 0 0 1 48 0" stroke={colors.saffron} {...dashed} />
    <Path d="M6 36h80l-9 36H15z" stroke={colors.saffron} strokeLinejoin="round" {...dashed} />
  </Svg>
);

/** Rien à peser : la place des objets est dessinée en pointillés. */
export const EmptyBalance = () => (
  <AnimatedBalance size={270} left={<MoneyPlace />} right={<BasketPlace />} label="Une balance vide" />
);
