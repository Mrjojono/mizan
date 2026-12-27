import type { ReactNode } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import Animated from "react-native-reanimated";
import { asImage } from "@/lib/accessibility";
import { useAuth } from "@/features/auth/session";
import { useLaunch } from "../hooks/useLaunch";
import { discStyleFor, styles } from "./LaunchGate.styles";
import { LaunchMark } from "./LaunchMark";
import { SlowHint } from "./SlowHint";

type Props = {
  /** Polices chargées. La session, elle, est attendue ici. */
  ready: boolean;
  children: ReactNode;
};

/** Le M arrive pendant le chargement, puis grandit : l'app s'ouvre à travers sa coupe. */
export function LaunchGate({ ready, children }: Props) {
  const { width, height } = useWindowDimensions();
  const { isLoading } = useAuth();
  const { done, opening, strokes, markStyle, discStyle, coverStyle } = useLaunch(ready && !isLoading);

  return (
    <>
      <View style={styles.app}>{ready ? children : null}</View>
      {done ? null : (
        <Animated.View
          {...asImage("Mizan s’ouvre")}
          // Un seul calque pour le fondu : sinon Android rend chaque dessin transparent à part.
          needsOffscreenAlphaCompositing
          pointerEvents={opening ? "none" : "auto"}
          onLayout={() => SplashScreen.hideAsync()}
          style={[StyleSheet.absoluteFill, styles.cover, coverStyle]}
        >
          <StatusBar style="dark" />
          <Animated.View style={[styles.mark, markStyle]}>
            <LaunchMark {...strokes} />
          </Animated.View>
          <Animated.View style={[discStyleFor(width, height), discStyle]} />
          {opening ? null : <SlowHint />}
        </Animated.View>
      )}
    </>
  );
}
