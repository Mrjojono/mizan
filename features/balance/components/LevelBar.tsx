import { Bar } from "@/components/ui/Bar";
import { colors } from "@/theme";
import { levelTone, type Part } from "../score";

const TONES = { good: colors.lagoon, weak: colors.saffron, critical: colors.danger };

/** Points gagnés sur les points possibles. La couleur suit le niveau, le texte à côté le dit aussi. */
export const LevelBar = ({ part, index }: { part: Part; index?: number }) => (
  <Bar value={part.points / part.max} color={TONES[levelTone(part.level)]} index={index} />
);
