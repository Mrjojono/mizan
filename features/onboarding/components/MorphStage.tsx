import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import { Basket, Money, SavingsBox } from "@/components/brand";
import { asImage } from "@/lib/accessibility";
import { colors } from "@/theme";
import { useStageMotion } from "../hooks/useStageMotion";
import { MorphPan } from "./MorphPan";
import { stageStyles } from "./MorphStage.styles";
import { PanObject } from "./PanObject";
import { PIVOT, STAGE } from "./stage";

const LABELS = [
  "Le M de Mizan, en forme de balance",
  "Une balance : l’argent à gauche, un panier plus lourd à droite",
  "Une balance : l’argent à gauche, une tirelire à droite",
  "Le M de Mizan",
];

type Props = { progress: SharedValue<number>; index: number; width: number; play: boolean };

/** Le M s'ouvre en balance, puis se referme en M. */
export function MorphStage({ progress, index, width, play }: Props) {
  const k = width / STAGE.w;
  const styles = useMemo(() => stageStyles(k), [k]);
  const { shape, angle, appear } = useStageMotion(progress, index, play);

  const entrance = useAnimatedStyle(() => ({
    opacity: appear.get(),
    transform: [{ translateY: (1 - appear.get()) * 18 }],
  }));
  const swing = useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.get()}deg` }] }));
  const post = useAnimatedStyle(() => ({
    opacity: interpolate(shape.get(), [0.25, 0.6], [0, 1], "clamp"),
    transform: [{ scaleY: interpolate(shape.get(), [0.25, 0.95], [0, 1], "clamp") }],
  }));
  const base = useAnimatedStyle(() => ({
    transform: [{ scaleX: interpolate(shape.get(), [0.75, 1], [0, 1], "clamp") }],
  }));
  const arm = useAnimatedStyle(() => ({
    opacity: interpolate(shape.get(), [0.25, 0.6], [0, 1], "clamp"),
    // Les bouts du fléau suivent exactement la pointe des fils.
    transform: [{ scaleX: interpolate(shape.get(), [0, 1], [0.38, 1]) }],
  }));
  const pivot = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(shape.get(), [0.55, 1], [0, 1], "clamp") }],
  }));

  const shared = { k, shape, angle };

  return (
    <Animated.View
      {...asImage(LABELS[index])}
      needsOffscreenAlphaCompositing
      style={[styles.stage, entrance]}
    >
      <Animated.View style={[styles.post, post]} />
      <Animated.View style={[styles.base, base]} />
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: [PIVOT.x * k, PIVOT.y * k, 0] }, swing]}>
        <Animated.View style={[styles.arm, arm]} />
        <MorphPan {...shared} side={-1} cupColor={colors.lagoon}>
          <PanObject k={k} shape={shape} shown={index === 1 || index === 2} delay={250}>
            <Money size={118 * k} />
          </PanObject>
        </MorphPan>
        <MorphPan {...shared} side={1} cupColor={colors.saffron}>
          <PanObject k={k} shape={shape} shown={index === 1} delay={550}>
            <Basket size={100 * k} />
          </PanObject>
          <PanObject k={k} shape={shape} shown={index === 2} delay={350}>
            <SavingsBox size={100 * k} />
          </PanObject>
        </MorphPan>
      </Animated.View>
      <Animated.View style={[styles.pivot, pivot]}>
        <View style={styles.pivotDot} />
      </Animated.View>
    </Animated.View>
  );
}
