import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  notice: {
    ...type.small,
    padding: space.md,
    overflow: "hidden",
    borderRadius: radius.md,
    color: colors.lagoonText,
    backgroundColor: colors.lagoonSoft,
  },
  forgot: { alignSelf: "flex-start", paddingHorizontal: 0 },
});
