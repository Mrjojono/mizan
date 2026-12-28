import { useEffect } from "react";
import { useDerivedValue, useSharedValue, withDelay, withSpring, withTiming, type SharedValue } from "react-native-reanimated";
import { duration, easing, spring } from "@/motion";
import { shapeAt } from "../components/stage";

/** Penchant de la balance à chaque page : les dépenses pèsent, puis la tirelire remet d'aplomb. */
const TILT = [0, 7, 0, 0];

/** `play` : false tant que l'écran de lancement est devant. */
export function useStageMotion(progress: SharedValue<number>, index: number, play: boolean) {
  const angle = useSharedValue(0);
  const appear = useSharedValue(0);

  useEffect(() => {
    if (play) appear.set(withTiming(1, { duration: duration.scene, easing: easing.enter }));
  }, [appear, play]);

  useEffect(() => {
    // On attend que le panier soit posé avant de pencher.
    angle.set(withDelay(TILT[index] ? 700 : 0, withSpring(TILT[index], spring.balance)));
  }, [angle, index]);

  return { angle, appear, shape: useDerivedValue(() => shapeAt(progress.get())) };
}
