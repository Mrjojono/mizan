import { StyleSheet } from "react-native";
import { colors, radius, touchTarget, type } from "@/theme";

export const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  avatar: {
    width: touchTarget,
    height: touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.ink,
  },
  initials: { ...type.bodyBold, color: colors.white },
  dot: {
    position: "absolute",
    top: 11,
    right: 12,
    width: 11,
    height: 11,
    borderWidth: 2,
    borderColor: colors.mist,
    borderRadius: radius.full,
    backgroundColor: colors.danger,
  },
});
