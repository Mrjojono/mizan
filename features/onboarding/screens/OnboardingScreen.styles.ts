import { StyleSheet } from "react-native";
import { colors, space, touchTarget } from "@/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  loading: { flex: 1, backgroundColor: colors.saffronSoft },
  stage: { position: "absolute", left: 0, right: 0, alignItems: "center" },
  wordmark: { marginTop: -space.sm },
  skip: { position: "absolute", right: space.sm },
  skipButton: { minHeight: touchTarget },
  footer: { position: "absolute", left: 0, right: 0, bottom: 0, gap: space.md, paddingHorizontal: space.lg },
});
