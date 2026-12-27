import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  amounts: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: space.md },
  legend: { flexDirection: "row", alignItems: "center", gap: space.sm },
  dot: { width: 12, height: 12, borderRadius: radius.full },
  text: { ...type.small, color: colors.muted },
  amount: { ...type.title2, color: colors.ink },
});
