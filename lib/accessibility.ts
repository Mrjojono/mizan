import { Platform } from "react-native";

/**
 * Un dessin composé de plusieurs vues, lu comme une seule image.
 * Sur Android, `accessible` rend aussi la vue sélectionnable au clavier : le système pose alors
 * un rectangle clair dessus quand l'écran arrive. Le libellé suffit pour TalkBack.
 */
export const asImage = (label: string) =>
  ({
    accessible: Platform.OS === "ios",
    accessibilityRole: "image",
    accessibilityLabel: label,
    importantForAccessibility: "yes",
  }) as const;
