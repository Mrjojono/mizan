import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  page: { gap: space.sm, paddingHorizontal: space.lg },
  title: { ...type.title1, textAlign: "center", color: colors.ink },
  text: { ...type.body, textAlign: "center", color: colors.ink },
});
