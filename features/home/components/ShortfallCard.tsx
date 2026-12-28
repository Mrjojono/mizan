import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { PressableRow } from "@/motion";
import { block, colors, space, type } from "@/theme";

/** Prévient d'un découvert, et ouvre le calcul. */
export function ShortfallCard({ title }: { title: string }) {
  const router = useRouter();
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
