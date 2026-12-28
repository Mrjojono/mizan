import { StyleSheet } from "react-native";
import { colors, radius, type } from "@/theme";

export const styles = StyleSheet.create({
  avatar: {
    width: 88,
    height: 88,
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.ink,
  },
  initials: { ...type.title1, color: colors.white },
});
