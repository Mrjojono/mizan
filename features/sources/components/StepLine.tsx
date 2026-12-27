import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Check } from "lucide-react-native";
import { colors, space, type } from "@/theme";

export function StepLine({ label, state }: { label: string; state: "waiting" | "running" | "done" }) {
  return (
    <View style={styles.row} accessible accessibilityLabel={state === "done" ? `${label}, fait` : label}>
      <View style={styles.icon}>
        {state === "done" ? <Check size={22} strokeWidth={2.6} color={colors.lagoonText} /> : null}
        {state === "running" ? <ActivityIndicator size="small" color={colors.ink} /> : null}
      </View>
      <Text style={[styles.label, state !== "done" && styles.pending]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  icon: { width: 24, height: 24, alignItems: "center", justifyContent: "center" },
  label: { ...type.body, color: colors.ink },
  pending: { color: colors.muted },
});
