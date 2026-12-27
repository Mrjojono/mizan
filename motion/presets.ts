import { FadeIn, FadeOut } from "react-native-reanimated";
import { duration } from "./tokens";

/** Contenu qui remplace un chargement, ou qui disparaît. Pour une entrée de bloc, voir Enter. */
export const enterFade = () => FadeIn.duration(duration.enter);
export const exitFade = () => FadeOut.duration(duration.exit);

/** Mêmes fondus, plus lents, pour les scènes en plein écran. */
export const sceneFadeIn = () => FadeIn.duration(450).delay(120);
export const sceneFadeOut = () => FadeOut.duration(250);
