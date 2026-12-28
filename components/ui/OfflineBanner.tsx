import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CircleCheck, CloudOff, WifiOff } from "lucide-react-native";
import { SafeAreaInsetsContext, useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/features/auth/session";
import { useConnectionNotice, type ConnectionNotice } from "@/hooks/useConnectionNotice";
import { colors, space, type } from "@/theme";

const NOTICES = {
  "no-network": { text: "Vous êtes hors ligne", Icon: WifiOff, background: colors.saffronSoft },
  "server-down": { text: "Service momentanément indisponible", Icon: CloudOff, background: colors.saffronSoft },
  back: { text: "Connexion rétablie", Icon: CircleCheck, background: colors.lagoonSoft },
} as const satisfies Record<ConnectionNotice, unknown>;

/**
 * Dit l'état de la connexion au-dessus de l'app. Il pousse l'écran vers le bas au lieu de le couvrir :
 * la marge du haut est déjà prise par le bandeau, on la retire donc aux écrans.
 */
export function OfflineBanner({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuth();
  const current = useConnectionNotice();
  // Avant la connexion, chaque formulaire affiche déjà sa propre erreur de réseau.
  const notice = isAuthenticated && current ? NOTICES[current] : null;

  return (
    <SafeAreaInsetsContext.Provider value={notice ? { ...insets, top: 0 } : insets}>
      {notice ? (
        <View
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={[styles.banner, { paddingTop: insets.top + space.xs, backgroundColor: notice.background }]}
        >
          <notice.Icon size={18} color={colors.ink} />
          <Text style={styles.text}>{notice.text}</Text>
        </View>
      ) : null}
      <View style={styles.app}>{children}</View>
    </SafeAreaInsetsContext.Provider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    paddingBottom: space.sm,
    paddingHorizontal: space.md,
  },
  text: { ...type.small, color: colors.ink },
});
