import { StyleSheet } from "react-native";
import { colors, radius } from "@/theme";

export const styles = StyleSheet.create({
  disc: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.white,
  },
});
