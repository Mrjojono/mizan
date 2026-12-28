import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { ...type.title1, color: colors.ink },
  amount: { ...type.amount, color: colors.ink },
  label: { ...type.body, color: colors.muted },
  empty: { alignItems: "center", gap: space.lg, paddingVertical: space.lg },
  text: { ...type.body, textAlign: "center", color: colors.muted },
});
