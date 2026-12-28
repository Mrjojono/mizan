import { StyleSheet, Text, View } from "react-native";
import { Check } from "lucide-react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { formatFcfa } from "@/lib/money";
import { haptic, PressableRow } from "@/motion";
import { colors, radius, space, type } from "@/theme";
import type { Gesture } from "../hooks/usePlan";
import { isPartId, PARTS } from "../score";

/** Un geste à cocher. Une fois fait, il ne garde que son titre. */
export function GestureRow({ gesture, onToggle }: { gesture: Gesture; onToggle: () => void }) {
  const { title, message, component, actionAmount, done } = gesture;
  const about = [
    isPartId(component) ? PARTS[component].name : null,
    actionAmount ? `${formatFcfa(actionAmount)} par mois` : null,
  ].filter(Boolean);

  return (
    <PressableRow
      onPress={() => {
        if (done) haptic.select();
        else haptic.success();
        onToggle();
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      accessibilityLabel={[title, ...about, done ? "" : message].filter(Boolean).join(". ")}
      style={styles.row}
    >
      <View style={[styles.box, done && styles.boxDone]}>
        {done ? (
          <Animated.View entering={ZoomIn.springify().damping(12).stiffness(220)}>
            <Check size={18} strokeWidth={3} color={colors.white} />
          </Animated.View>
        ) : null}
      </View>
      <View style={styles.texts}>
        <Text style={[styles.title, done && styles.titleDone]}>{title}</Text>
        {about.length > 0 ? <Text style={styles.about}>{about.join(", ")}</Text> : null}
        {done ? null : <Text style={styles.message}>{message}</Text>}
      </View>
    </PressableRow>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: space.md, paddingVertical: space.sm },
  box: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.full,
  },
  boxDone: { borderColor: colors.ink, backgroundColor: colors.ink },
  texts: { flex: 1, gap: space.xs },
  title: { ...type.bodyBold, color: colors.ink },
  titleDone: { textDecorationLine: "line-through", color: colors.muted },
  about: { ...type.small, color: colors.lagoonText },
  message: { ...type.body, color: colors.muted },
});
