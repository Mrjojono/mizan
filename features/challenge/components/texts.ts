import { StyleSheet } from "react-native";
import { block, colors, space, type } from "@/theme";

/** Styles communs aux questions et aux réponses. */
export const styles = StyleSheet.create({
  title: { ...type.title1, color: colors.ink },
  text: { ...type.body, color: colors.ink },
  strong: { ...type.bodyBold, color: colors.ink },
  number: { ...type.title1, color: colors.ink },
  card: { ...block, gap: space.md, backgroundColor: colors.white },
});
