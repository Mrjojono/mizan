import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  right: { flexDirection: "row", alignItems: "center", gap: space.sm },
  value: { ...type.bodyBold, color: colors.ink },
});
