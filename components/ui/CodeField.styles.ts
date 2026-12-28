import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  field: { gap: space.sm },
  row: { flexDirection: "row", gap: space.sm },
  box: {
    flex: 1,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  boxActive: { borderWidth: 2, borderColor: colors.ink },
  boxError: { borderWidth: 2, borderColor: colors.danger },
  digit: { ...type.title2, color: colors.ink },
  // Champ réel, transparent, posé sur les cases : le collage et le remplissage automatique marchent.
  input: { ...StyleSheet.absoluteFillObject, opacity: 0.02, color: "transparent" },
});
