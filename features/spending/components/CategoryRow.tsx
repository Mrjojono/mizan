import { Text, View } from "react-native";
import { categoryOf } from "@/components/money/categories";
import { Bar } from "@/components/ui/Bar";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { formatFcfa } from "@/lib/money";
import { PressableRow } from "@/motion";
import type { CategoryDto } from "@/types/analytics";
import { capState } from "../caps";
import { styles } from "./CategoryRow.styles";

export const percentText = (value: number) => `${value.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}\u00A0%`;

type Props = { category: CategoryDto; /** Plafond du mois, s'il y en a un. */ cap?: number; index: number; onPress: () => void };

/** Une catégorie : son montant, sa part des dépenses et ce qui reste avant le plafond. */
export function CategoryRow({ category, cap, index, onPress }: Props) {
  const { label, Icon } = categoryOf(category.category);
  const limit = cap === undefined ? null : capState(category.amount, cap);
  return (
    <PressableRow
      accessibilityLabel={`${label}, ${formatFcfa(category.amount)}, ${percentText(category.percent)}${limit ? `, ${limit.text}` : ""}`}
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
        {limit ? <Text style={[styles.limit, limit.alert && styles.alert]}>{limit.text}</Text> : null}
      </View>
    </PressableRow>
  );
}
