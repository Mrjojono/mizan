import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  loading: { marginTop: space.xxl },
  label: { ...type.body, color: colors.muted },
  amount: { ...type.amount, color: colors.ink },
});
