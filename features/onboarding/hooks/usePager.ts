import { useState } from "react";
import { useWindowDimensions } from "react-native";
import Animated, {
  cancelAnimation,
  scrollTo,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { duration, easing, spring } from "@/motion";
import { LAST } from "../content";

/** Défilement page par page. `progress` va de 0 à 3 et suit le doigt avec un léger retard. */
export function usePager(start: number) {
  const { width } = useWindowDimensions();
  const reduced = useReducedMotion();
  const ref = useAnimatedRef<Animated.ScrollView>();
  const position = useSharedValue(start);
  const progress = useSharedValue(start);
  const slide = useSharedValue(start);
  const sliding = useSharedValue(false);
  const [index, setIndex] = useState(start);

  const onScroll = useAnimatedScrollHandler({
    onBeginDrag: () => {
      cancelAnimation(slide);
      sliding.set(false);
    },
    onScroll: (e) => {
      position.set(e.contentOffset.x / width);
    },
  });

  // Couleurs, formes et textes lisent `progress` : aucun à-coup, même sur un geste sec.
  useAnimatedReaction(
    () => position.get(),
    (now, before) => {
      if (now === before) return;
      progress.set(reduced ? now : withSpring(now, spring.follow));
      const page = Math.max(0, Math.min(LAST, Math.round(now)));
      if (before !== null && page !== Math.round(before)) scheduleOnRN(setIndex, page);
    },
  );

  // Le défilement natif d'Android est sec (250 ms) : on conduit le nôtre.
  useAnimatedReaction(
    () => slide.get(),
    (page) => {
      if (sliding.get()) scrollTo(ref, page * width, 0, false);
    },
  );

  const goTo = (page: number) => {
    slide.set(position.get());
    sliding.set(true);
    slide.set(
      withTiming(page, { duration: reduced ? 0 : duration.scene, easing: easing.soft }, () => {
        sliding.set(false);
      }),
    );
  };

  return { ref, width, position, progress, index, onScroll, goTo };
}
