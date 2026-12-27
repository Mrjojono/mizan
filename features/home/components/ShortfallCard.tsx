import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { PressableRow } from "@/motion";
import { block, colors, space, type } from "@/theme";
import type { ForecastStep } from "../forecast";

export const shortfallTitle = (step: ForecastStep) => `Il manquera ${formatFcfa(-step.balance)} le ${dayLabel(step.date)}`;

/** Prévient avant le découvert, et ouvre le calcul. */
export function ShortfallCard({ step }: { step: ForecastStep }) {
  const router = useRouter();
  const title = shortfallTitle(step);
  return (
    <View style={styles.block}>
      <PressableRow accessibilityLabel={`${title}. Voir le calcul`} onPress={() => router.push("/shortfall")} style={styles.card}>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.link}>Voir le calcul</Text>
      </View>
      <ChevronRight size={24} color={colors.ink} />
      </PressableRow>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { ...block, paddingVertical: space.sm, backgroundColor: colors.saffron },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingVertical: space.md,
  },
  texts: { flex: 1, gap: space.xs },
  title: { ...type.title2, color: colors.ink },
  link: { ...type.small, color: colors.ink },
});
