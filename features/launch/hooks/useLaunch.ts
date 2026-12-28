import { useEffect, useState } from "react";
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { duration, easing, spring } from "@/motion";
import { useLaunchStore } from "../launchStore";

/** Le M arrive : le trait, puis les deux coupes. */
const DRAW_MS = 750;
const ARRIVED_MS = 1350;
/** Le M prend son élan, grandit, puis laisse voir l'app. */
const GATHER_MS = 240;
const GROW_MS = 900;
/** On voit d'abord le M grandir, puis sa coupe remplit l'écran. */
const FILL_DELAY = 260;
const REVEAL_AT = GATHER_MS + GROW_MS - 120;
const GROWN = 12;

export function useLaunch(ready: boolean) {
  const reduced = useReducedMotion();
  const [arrived, setArrived] = useState(false);
  const [done, setDone] = useState(false);
  const stroke = useSharedValue(reduced ? 1 : 0);
  const leftCup = useSharedValue(reduced ? 1 : 0);
  const rightCup = useSharedValue(reduced ? 1 : 0);
  const size = useSharedValue(1);
  const disc = useSharedValue(0);
  const reveal = useSharedValue(0);
  const opening = ready && (arrived || reduced);

  useEffect(() => {
    if (!reduced) {
      stroke.set(withTiming(1, { duration: DRAW_MS, easing: easing.soft }));
      leftCup.set(withDelay(DRAW_MS - 220, withSpring(1, spring.drop)));
      rightCup.set(withDelay(DRAW_MS - 90, withSpring(1, spring.drop)));
    }
    const timer = setTimeout(() => setArrived(true), ARRIVED_MS);
    return () => clearTimeout(timer);
  }, [leftCup, reduced, rightCup, stroke]);

  useEffect(() => {
    if (!opening) return;
    const wait = reduced ? 0 : REVEAL_AT;
    if (!reduced) {
      const grow = { duration: GROW_MS, easing: easing.soft };
      size.set(withSequence(withTiming(0.9, { duration: GATHER_MS, easing: easing.soft }), withTiming(GROWN, grow)));
      disc.set(
        withDelay(GATHER_MS + FILL_DELAY, withTiming(1, { duration: GROW_MS - FILL_DELAY, easing: easing.soft })),
      );
    }
    reveal.set(
      withDelay(
        wait,
        withTiming(1, { duration: reduced ? duration.exit : 450, easing: easing.move }, () => {
          scheduleOnRN(setDone, true);
        }),
      ),
    );
    const timer = setTimeout(() => useLaunchStore.setState({ opened: true }), wait);
    return () => clearTimeout(timer);
  }, [disc, opening, reduced, reveal, size]);

  const markStyle = useAnimatedStyle(() => ({ transform: [{ scale: size.get() }] }));
  const discStyle = useAnimatedStyle(() => ({ transform: [{ scale: disc.get() }] }));
  const coverStyle = useAnimatedStyle(() => ({ opacity: 1 - reveal.get() }));

  return { done, opening, strokes: { stroke, leftCup, rightCup }, markStyle, discStyle, coverStyle };
}
