import { StyleSheet } from "react-native";
import { colors, radius, space } from "@/theme";

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignSelf: "center", gap: space.sm + 2, padding: space.sm },
  dot: { width: 8, height: 8, borderRadius: radius.full, backgroundColor: colors.ink },
});
