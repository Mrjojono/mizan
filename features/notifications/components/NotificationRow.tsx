import { StyleSheet, Text, View } from "react-native";
import { Bell, ReceiptText } from "lucide-react-native";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { dayLabel } from "@/lib/dates";
import { PressableRow } from "@/motion";
import { colors, radius, space, type } from "@/theme";
import type { Notification } from "@/services/notifications";
import { whenText } from "../group";
import { KINDS } from "../types";

/** Une opération reçue mène aux dépenses. Le serveur n'a pas de type à part pour elle. */
const TO_SPENDING = /\/analysis$/;
const URGENT = /^(high|critical|warning)$/i;

export function NotificationRow({ item, now, onPress }: { item: Notification; now: Date; onPress: () => void }) {
  const Icon = TO_SPENDING.test(item.link ?? "") ? ReceiptText : (KINDS[item.type]?.Icon ?? Bell);
  const when = whenText(item.createdAt, now, dayLabel);
  return (
    <PressableRow
      accessibilityLabel={`${item.isRead ? "" : "Non lu. "}${item.title}. ${item.body} ${when}`}
      onPress={onPress}
      style={styles.row}
    >
      <RoundIcon icon={(p) => <Icon {...p} />} tone={URGENT.test(item.severity ?? "") ? "spent" : "neutral"} />
      <View style={styles.texts}>
        <Text style={[styles.title, item.isRead && styles.read]}>{item.title}</Text>
        <Text style={styles.text}>{item.body}</Text>
        <Text style={styles.text}>{when}</Text>
      </View>
      {item.isRead ? null : <View style={styles.dot} />}
    </PressableRow>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: space.md },
  texts: { flex: 1, gap: 2 },
  title: { ...type.bodyBold, color: colors.ink },
  read: { fontFamily: type.body.fontFamily },
  text: { ...type.small, color: colors.muted },
  dot: { width: 10, height: 10, marginTop: 7, borderRadius: radius.full, backgroundColor: colors.saffron },
});
