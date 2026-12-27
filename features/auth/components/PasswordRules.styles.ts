import { StyleSheet } from "react-native";
import { colors, radius, space, type } from "@/theme";

export const styles = StyleSheet.create({
  list: { gap: space.sm },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  mark: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.mist,
  },
  markDone: { backgroundColor: colors.lagoonSoft },
  text: { ...type.small, color: colors.muted },
  textDone: { color: colors.ink },
});
