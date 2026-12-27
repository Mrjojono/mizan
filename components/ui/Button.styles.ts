import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: space.lg,
    borderRadius: radius.full,
  },
  label: { ...type.bodyBold, textAlign: "center" },
  link: { minHeight: 48, alignSelf: "center", paddingHorizontal: space.sm },
  linkLabel: { textDecorationLine: "underline" },
  disabled: { opacity: 0.45 },
});

export const variants = {
  primary: { background: colors.ink, text: colors.white },
  soft: { background: colors.mist, text: colors.ink },
  accent: { background: colors.saffron, text: colors.ink },
  /** Second bouton sur un fond teinté. */
  onTint: { background: "rgba(255, 255, 255, 0.7)", text: colors.ink },
  /** Second bouton sur le bleu nuit. */
  onInk: { background: "rgba(255, 255, 255, 0.16)", text: colors.white },
  /** Action qui supprime ou qui coupe. */
  danger: { background: colors.danger, text: colors.white },
  link: { background: "transparent", text: colors.ink },
} as const;
