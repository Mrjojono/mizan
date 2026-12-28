import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  field: { gap: space.sm },
  label: { ...type.small, color: colors.ink },
  box: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: space.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
  },
  boxFocused: { borderWidth: 2, borderColor: colors.ink },
  boxError: { borderWidth: 2, borderColor: colors.danger },
  input: { ...type.body, flex: 1, lineHeight: undefined, paddingVertical: space.md, color: colors.ink },
  hint: { ...type.small, color: colors.muted },
});
