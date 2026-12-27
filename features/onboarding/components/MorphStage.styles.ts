import { StyleSheet } from "react-native";
import { colors, radius } from "@/theme";
import { ARM, PIVOT, STAGE } from "./stage";

/** Le pied, le fléau et le pivot sont de simples formes : seul leur `transform` bouge. */
export const stageStyles = (k: number) =>
  StyleSheet.create({
    stage: { width: STAGE.w * k, height: STAGE.h * k },
    post: {
      backgroundColor: colors.ink,
      position: "absolute",
      left: (PIVOT.x - 3.5) * k,
      top: PIVOT.y * k,
      width: 7 * k,
      height: 206 * k,
      transformOrigin: "top",
    },
    base: {
      backgroundColor: colors.ink,
      position: "absolute",
      left: (PIVOT.x - 40) * k,
      top: (PIVOT.y + 203) * k,
      width: 80 * k,
      height: 7 * k,
      borderRadius: radius.full,
    },
    arm: {
      backgroundColor: colors.ink,
      position: "absolute",
      left: (PIVOT.x - ARM - 4) * k,
      top: (PIVOT.y - 4) * k,
      width: (ARM * 2 + 8) * k,
      height: 8 * k,
      borderRadius: radius.full,
    },
    pivot: {
      backgroundColor: colors.ink,
      position: "absolute",
      left: (PIVOT.x - 10) * k,
      top: (PIVOT.y - 10) * k,
      width: 20 * k,
      height: 20 * k,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    pivotDot: { width: 8 * k, height: 8 * k, borderRadius: radius.full, backgroundColor: colors.saffron },
  });
