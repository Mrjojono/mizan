import { StyleSheet, Text } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { haptic, PressableScale } from "@/motion";
import { colors, radius, space, type } from "@/theme";

type Props = { label: string; Icon: LucideIcon; selected: boolean; onPress: () => void };

/** Un projet parmi six : grande zone à toucher, une icône, un nom. */
export function ChoiceTile({ label, Icon, selected, onPress }: Props) {
  return (
    <PressableScale
      onPress={() => {
        haptic.select();
        onPress();
      }}
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={label}
      style={[styles.tile, selected && styles.selected]}
    >
      <Icon size={28} color={colors.ink} />
      <Text style={styles.label}>{label}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  tile: {
    minHeight: 112,
    justifyContent: "space-between",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.lg,
    backgroundColor: colors.mist,
  },
  selected: { backgroundColor: colors.lagoon },
  label: { ...type.bodyBold, color: colors.ink },
});
