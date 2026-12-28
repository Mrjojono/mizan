import { Children, isValidElement, type ReactNode } from "react";
import { StyleSheet } from "react-native";
import { space } from "@/theme";
import { Enter } from "./Enter";

/** Le contenu d'un écran arrive bloc après bloc, une seule fois. Un enfant absent ne laisse pas de vide. */
export const Cascade = ({ children }: { children: ReactNode }) =>
  Children.toArray(children)
    .filter(isValidElement)
    .map((child, index) => (
      <Enter key={child.key} index={index} style={styles.edge}>
        {child}
      </Enter>
    ));

const styles = StyleSheet.create({
  // Va jusqu'aux bords de l'écran : pendant le fondu, Android coupe ce qui dépasse, dont les grands blocs de couleur.
  edge: { marginHorizontal: -space.lg, paddingHorizontal: space.lg },
});
