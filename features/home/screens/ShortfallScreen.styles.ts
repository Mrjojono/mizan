import { StyleSheet } from "react-native";
import { block, colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  sheet: { ...block, gap: space.md, backgroundColor: colors.mist },
  step: { flexDirection: "row", alignItems: "center", gap: space.md },
  what: { flex: 1 },
  label: { ...type.bodyBold, color: colors.ink },
  detail: { ...type.small, color: colors.muted },
  balance: { ...type.title3, color: colors.ink },
  negative: { color: colors.danger },
});
