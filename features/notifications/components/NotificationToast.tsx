import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { X } from "lucide-react-native";
import Animated, { FadeOutUp, SlideInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconButton } from "@/components/ui/IconButton";
import { PressableScale } from "@/motion";
import { duration, easing } from "@/motion/tokens";
import { useNotificationStore } from "@/stores/notificationStore";
import { colors, radius, space, type } from "@/theme";

const SHOWN_MS = 5_000;

/** Message reçu pendant que l'app est ouverte. Les anciens ne reviennent pas à chaque démarrage. */
export function NotificationToast() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const arrived = useNotificationStore((s) => s.arrived);
  const dismiss = useNotificationStore((s) => s.dismissArrived);

  useEffect(() => {
    if (!arrived) return;
    const timer = setTimeout(dismiss, SHOWN_MS);
    return () => clearTimeout(timer);
  }, [arrived, dismiss]);

  if (!arrived) return null;
  const open = () => {
    dismiss();
    router.push("/notifications");
  };

  return (
    <Animated.View
      key={arrived.id}
      accessibilityLiveRegion="polite"
      entering={SlideInUp.duration(duration.screen).easing(easing.enter)}
      exiting={FadeOutUp.duration(duration.exit)}
      style={[styles.toast, { top: insets.top + space.sm }]}
    >
      <PressableScale to={0.99} accessibilityLabel={`${arrived.title}. ${arrived.body}`} onPress={open} style={styles.texts}>
        <Text numberOfLines={1} style={styles.title}>
          {arrived.title}
        </Text>
        <Text numberOfLines={2} style={styles.text}>
          {arrived.body}
        </Text>
      </PressableScale>
      <View>
        <IconButton label="Fermer" onPress={dismiss}>
          <X size={20} color={colors.white} />
        </IconButton>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: space.md,
    right: space.md,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: space.lg,
    paddingRight: space.sm,
    paddingVertical: space.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
  },
  texts: { flex: 1 },
  title: { ...type.bodyBold, color: colors.white },
  text: { ...type.small, color: colors.white },
});
