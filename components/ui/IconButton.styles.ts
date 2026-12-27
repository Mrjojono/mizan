import { StyleSheet } from "react-native";
import { colors, radius, touchTarget } from "@/theme";

export const styles = StyleSheet.create({
  button: { width: touchTarget, height: touchTarget, alignItems: "center", justifyContent: "center" },
  filled: { borderRadius: radius.full, backgroundColor: colors.mist },
  onTint: { backgroundColor: colors.white },
});
