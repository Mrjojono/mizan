import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";
import { IconButton } from "@/components/ui/IconButton";
import { useAuth } from "@/features/auth/session";
import { initialsOf } from "@/lib/words";
import { PressableScale } from "@/motion";
import { useUnreadBadge } from "@/queries/useNotifications";
import { colors } from "@/theme";
import { styles } from "./HomeTop.styles";

export function HomeTop() {
  const router = useRouter();
  const { user } = useAuth();
  const unread = useUnreadBadge();

  return (
    <View style={styles.row}>
      <PressableScale accessibilityLabel="Mon profil" onPress={() => router.push("/profile")} style={styles.avatar}>
        <Text style={styles.initials}>{initialsOf(user?.name ?? user?.username ?? user?.email ?? "")}</Text>
      </PressableScale>
      <View>
        <IconButton
          filled
          label={unread > 0 ? `Notifications, ${unread} non lues` : "Notifications"}
          onPress={() => router.push("/notifications")}
        >
          <Bell size={22} color={colors.ink} />
        </IconButton>
        {unread > 0 ? <View pointerEvents="none" style={styles.dot} /> : null}
      </View>
    </View>
  );
}
