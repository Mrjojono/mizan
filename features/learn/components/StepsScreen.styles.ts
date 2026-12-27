import { StyleSheet } from "react-native";
import { colors, radius, space } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: "row", alignItems: "center", gap: space.md, paddingHorizontal: space.lg },
  steps: { flex: 1, flexDirection: "row", gap: space.xs },
  step: { flex: 1, height: 6, borderRadius: radius.full, backgroundColor: colors.line },
  stepOn: { backgroundColor: colors.ink },
  body: { flex: 1 },
  content: { gap: space.lg, padding: space.lg },
  footer: { gap: space.sm, paddingHorizontal: space.lg, paddingTop: space.sm },
});
