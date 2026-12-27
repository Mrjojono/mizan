import { StyleSheet } from "react-native";
import { colors, space, type } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: space.lg },
  body: { flex: 1, alignItems: "center", justifyContent: "center", gap: space.lg },
  title: { ...type.title1, textAlign: "center" },
  text: { ...type.body, maxWidth: 320, textAlign: "center" },
  footer: { gap: space.sm },
});

export const tones = {
  lagoon: { background: colors.lagoon, text: colors.ink, pattern: "#0FA3AE", bar: "dark" },
  ink: { background: colors.ink, text: colors.white, pattern: "#2E2768", bar: "light" },
  saffron: { background: colors.saffron, text: colors.ink, pattern: "#F2A500", bar: "dark" },
} as const;
