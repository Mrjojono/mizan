import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { colors, radius, touchTarget } from "@/theme";

const tones = {
  neutral: { background: colors.mist, color: colors.ink },
  good: { background: colors.lagoonSoft, color: colors.lagoonText },
  spent: { background: colors.saffronSoft, color: colors.saffronText },
  stop: { background: colors.dangerSoft, color: colors.danger },
} as const;

export type IconTone = keyof typeof tones;
export type RenderIcon = (props: { size: number; color: string }) => ReactNode;

/** Pastille ronde. La teinte porte un sens : entré, sorti, interdit. */
export function RoundIcon({ icon, tone = "neutral" }: { icon: RenderIcon; tone?: IconTone }) {
  const { background, color } = tones[tone];
  return <View style={[styles.circle, { backgroundColor: background }]}>{icon({ size: 22, color })}</View>;
}

const styles = StyleSheet.create({
  circle: {
    width: touchTarget,
    height: touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
  },
});
