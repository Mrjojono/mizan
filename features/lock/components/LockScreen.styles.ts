import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: space.lg, backgroundColor: colors.saffronSoft },
  body: { flex: 1, alignItems: "center", justifyContent: "center", gap: space.xl },
  title: { ...type.title1, textAlign: "center", color: colors.ink },
  text: { ...type.body, textAlign: "center", color: colors.ink },
  footer: { gap: space.sm },
});
