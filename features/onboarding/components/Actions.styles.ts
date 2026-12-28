import { StyleSheet } from "react-native";
import { space } from "@/theme";

const BUTTON = 56;
/** De combien le premier bouton monte à la dernière page. */
export const LIFT = BUTTON + space.sm;

export const styles = StyleSheet.create({
  // Hauteur de deux boutons : les textes ne sautent pas à la dernière page.
  actions: { height: BUTTON + LIFT },
  action: { position: "absolute", left: 0, right: 0, bottom: 0 },
});
