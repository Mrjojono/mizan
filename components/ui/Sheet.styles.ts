import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  backdrop: { backgroundColor: colors.ink },
  background: { borderRadius: radius.lg, backgroundColor: colors.white },
  handle: { width: 40, height: 5, backgroundColor: colors.line },
  content: { gap: space.sm, paddingHorizontal: space.lg, paddingTop: space.sm },
  title: { ...type.title2, color: colors.ink },
  text: { ...type.body, color: colors.muted },
  body: { gap: space.sm, paddingTop: space.md },
});
