import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-start", gap: space.sm },
  icon: { marginTop: 1 },
  text: { ...type.small, flex: 1, color: colors.danger },
});
