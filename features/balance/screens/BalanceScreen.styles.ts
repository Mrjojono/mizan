import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  title: { ...type.title1, color: colors.ink },
  visual: { alignItems: "center" },
  summary: { ...type.bodyBold, color: colors.ink },
  score: { flexDirection: "row", alignItems: "flex-end", gap: space.md },
  number: { ...type.amount, fontSize: 84, lineHeight: 92, letterSpacing: -2, color: colors.ink },
  scoreTexts: { flexShrink: 1, paddingBottom: space.md },
  unit: { ...type.bodyBold, color: colors.ink },
  change: { ...type.small, color: colors.muted },
});
