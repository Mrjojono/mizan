import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: space.lg },
  shells: { flexDirection: "row", gap: space.sm },
  count: { ...type.small, minWidth: 48, textAlign: "right", color: colors.ink },
  body: { flex: 1 },
  content: { flexGrow: 1, gap: space.lg, padding: space.lg },
  footer: { paddingHorizontal: space.lg, paddingTop: space.sm },
});
