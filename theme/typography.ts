import type { TextStyle } from "react-native";

/** Gabarito pour les titres et les montants, Instrument Sans pour le reste. */
export const fonts = {
  title: "Gabarito_700Bold",
  amount: "Gabarito_800ExtraBold",
  body: "InstrumentSans_400Regular",
  bodyMedium: "InstrumentSans_500Medium",
  bodyBold: "InstrumentSans_600SemiBold",
} as const;

export const type = {
  amount: { fontFamily: fonts.amount, fontSize: 44, lineHeight: 50, letterSpacing: -0.9 },
  title1: { fontFamily: fonts.title, fontSize: 32, lineHeight: 37, letterSpacing: -0.6 },
  title2: { fontFamily: fonts.title, fontSize: 24, lineHeight: 29, letterSpacing: -0.3 },
  title3: { fontFamily: fonts.title, fontSize: 19, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
  bodyBold: { fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 23 },
  small: { fontFamily: fonts.bodyMedium, fontSize: 14, lineHeight: 20 },
} as const satisfies Record<string, TextStyle>;
