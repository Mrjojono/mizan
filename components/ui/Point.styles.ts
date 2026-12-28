import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  texts: { flex: 1, gap: 2 },
  title: { ...type.bodyBold, color: colors.ink },
  text: { ...type.small, color: colors.muted },
});
