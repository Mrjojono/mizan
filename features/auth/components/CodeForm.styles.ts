import { StyleSheet } from "react-native";
import { colors, touchTarget, type } from "@/theme";

export const styles = StyleSheet.create({
  resend: { minHeight: touchTarget, justifyContent: "center", alignItems: "flex-start" },
  wait: { ...type.small, color: colors.muted },
});
