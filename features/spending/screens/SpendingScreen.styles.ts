import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  title: { ...type.title1, color: colors.ink },
  hero: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  amount: { ...type.amount, color: colors.ink },
  share: { gap: space.sm },
  shareText: { ...type.body, color: colors.ink },
  bar: { flexDirection: "row" },
  empty: { alignItems: "center", gap: space.lg, paddingVertical: space.lg },
  text: { ...type.body, textAlign: "center", color: colors.muted },
});
