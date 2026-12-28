import { StyleSheet } from "react-native";
import { colors, space, touchTarget, type } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  header: {
    minHeight: touchTarget,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: space.lg,
  },
  step: { ...type.small, color: colors.muted },
  scroll: { flex: 1 },
  content: { flexGrow: 1, gap: space.lg, paddingHorizontal: space.lg, paddingTop: space.lg, paddingBottom: space.lg },
  visual: { alignItems: "center", paddingVertical: space.md },
  intro: { gap: space.sm },
  title: { ...type.title1, color: colors.ink },
  subtitle: { ...type.body, color: colors.muted },
  footer: { gap: space.sm, paddingHorizontal: space.lg, paddingTop: space.sm },
});
