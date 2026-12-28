import { StyleSheet } from "react-native";
import { colors, fonts } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  bar: { borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.white, elevation: 0 },
  label: { marginTop: 2, fontFamily: fonts.bodyMedium, fontSize: 12 },
  labelFocused: { fontFamily: fonts.bodyBold },
});
