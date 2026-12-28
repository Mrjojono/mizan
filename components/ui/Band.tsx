import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { block, colors, space } from "@/theme";

const tones = { good: colors.lagoonSoft, attention: colors.saffronSoft } as const;

/** Bande colorée d'un bord à l'autre de l'écran, pour le dessin principal. */
export function Band({ tone = "good", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <View style={[styles.band, { backgroundColor: tones[tone] }]}>{children}</View>;
}

const styles = StyleSheet.create({
  band: { ...block, gap: space.lg },
});
