import { Text, View } from "react-native";
import { categoryOf } from "@/components/money/categories";
import { Bar } from "@/components/ui/Bar";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { formatFcfa } from "@/lib/money";
import { PressableRow } from "@/motion";
import type { CategoryDto } from "@/types/analytics";
import { styles } from "./CategoryRow.styles";

export const percentText = (value: number) => `${value.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}\u00A0%`;

/** Une catégorie : son montant et sa part des dépenses. */
export function CategoryRow({ category, index, onPress }: { category: CategoryDto; index: number; onPress: () => void }) {
  const { label, Icon } = categoryOf(category.category);
  return (
    <PressableRow
      accessibilityLabel={`${label}, ${formatFcfa(category.amount)}, ${percentText(category.percent)}`}
      onPress={onPress}
      style={styles.row}
    >
      <RoundIcon tone="spent" icon={(p) => <Icon {...p} />} />
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.label}>{formatFcfa(category.amount)}</Text>
        </View>
        <View style={styles.line}>
          <Bar value={category.percent / 100} index={index} />
          <Text style={styles.percent}>{percentText(category.percent)}</Text>
        </View>
      </View>
    </PressableRow>
  );
}
