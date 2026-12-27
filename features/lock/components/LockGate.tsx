import { useEffect, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { Keyframe } from "react-native-reanimated";
import { useAuth } from "@/features/auth/session";
import { duration, easing } from "@/motion/tokens";
import { colors } from "@/theme";
import { releaseLock, useLock } from "../lockStore";
import { useLockWatcher } from "../useLockWatcher";
import { LockScreen } from "./LockScreen";

/** Le verrou s'ouvre comme l'app : il grandit en s'effaçant. */
const opening = new Keyframe({
  from: { opacity: 1, transform: [{ scale: 1 }] },
  to: { opacity: 0, transform: [{ scale: 1.25 }], easing: easing.soft },
}).duration(duration.screen);

/**
 * Couvre l'app tant qu'elle est verrouillée, ou qu'on ne sait pas encore si elle doit l'être.
 * Dessous, rien ne se touche, un lecteur d'écran ne lit rien et aucun message ne s'affiche.
 */
export function LockGate({ children }: { children: ReactNode }) {
  useLockWatcher();
  const { isAuthenticated, isLoading } = useAuth();
  const { ready, locked } = useLock();

  // Sans session, rien à protéger. Et qui vient d'entrer son mot de passe n'a pas à prouver deux fois.
  useEffect(() => {
    if (ready && !isLoading && !isAuthenticated) releaseLock();
  }, [ready, isLoading, isAuthenticated]);

  const covered = isAuthenticated && (!ready || locked);
  return (
    <View style={styles.app}>
      <View
        style={styles.app}
        pointerEvents={covered ? "none" : "auto"}
        accessibilityElementsHidden={covered}
        importantForAccessibility={covered ? "no-hide-descendants" : "auto"}
      >
        {children}
      </View>
      {covered ? (
        <Animated.View needsOffscreenAlphaCompositing exiting={ready ? opening : undefined} style={styles.cover}>
          {ready ? <LockScreen /> : null}
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  cover: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.saffronSoft },
});
