import { StyleSheet } from "react-native";
import { block, colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  points: { gap: space.lg },
  note: { ...block, gap: space.xs, backgroundColor: colors.mist },
  noteTitle: { ...type.title3, color: colors.ink },
  noteText: { ...type.body, color: colors.ink },
});
