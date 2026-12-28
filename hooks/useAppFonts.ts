import { useFonts } from "expo-font";
import { Gabarito_700Bold, Gabarito_800ExtraBold } from "@expo-google-fonts/gabarito";
import {
  InstrumentSans_400Regular,
  InstrumentSans_500Medium,
  InstrumentSans_600SemiBold,
} from "@expo-google-fonts/instrument-sans";

/** Polices de Mizan. */
export function useAppFonts() {
  const [loaded] = useFonts({
    Gabarito_700Bold,
    Gabarito_800ExtraBold,
    InstrumentSans_400Regular,
    InstrumentSans_500Medium,
    InstrumentSans_600SemiBold,
  });
  return loaded;
}
