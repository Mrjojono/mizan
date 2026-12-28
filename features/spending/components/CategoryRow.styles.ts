import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  body: { flex: 1, gap: space.xs },
  line: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.md },
  label: { ...type.bodyBold, color: colors.ink },
  percent: { ...type.small, minWidth: 48, textAlign: "right", color: colors.muted },
  limit: { ...type.small, color: colors.muted },
  alert: { fontFamily: type.bodyBold.fontFamily, color: colors.saffronText },
});
