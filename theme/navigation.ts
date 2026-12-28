import type { Theme } from "@react-navigation/native";
import { colors } from "./colors";
import { fonts } from "./typography";

/** Couleurs que la navigation utilise d'elle-même, par exemple derrière un écran qui glisse. */
export const navigationTheme: Theme = {
  dark: false,
  colors: {
    primary: colors.ink,
    background: colors.white,
    card: colors.white,
    text: colors.ink,
    border: colors.line,
    notification: colors.saffron,
  },
  fonts: {
    regular: { fontFamily: fonts.body, fontWeight: "400" },
    medium: { fontFamily: fonts.bodyMedium, fontWeight: "500" },
    bold: { fontFamily: fonts.bodyBold, fontWeight: "600" },
    heavy: { fontFamily: fonts.title, fontWeight: "700" },
  },
};
