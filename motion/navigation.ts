import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { duration } from "./tokens";

/**
 * Le mouvement dit où l'on va :
 * detail = plus loin dans le même sujet, task = une tâche à finir ou fermer,
 * moment = un temps fort en plein écran, swap = changement sans hiérarchie.
 * Ces transitions sont natives : elles ne coûtent rien au JavaScript.
 */
export const screenTransition = {
  detail: { animation: "ios_from_right" },
  task: { animation: "slide_from_bottom" },
  moment: { animation: "fade", animationDuration: duration.screen },
  swap: { animation: "none" },
} as const satisfies Record<string, NativeStackNavigationOptions>;
