import { Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { PressableRow } from "@/motion";
import { colors } from "@/theme";
import { Point } from "./Point";
import { styles } from "./ListRow.styles";

type Props = Omit<Parameters<typeof Point>[0], "right"> & {
  /** Montant déjà écrit, à droite. */
  value?: string;
  onPress?: () => void;
};

/** Ligne de liste : une icône, deux textes, un montant. Une flèche si elle s'ouvre. */
export function ListRow({ value, onPress, ...point }: Props) {
  const row = (
    <Point
      {...point}
      right={
        <View style={styles.right}>
          {value ? <Text style={styles.value}>{value}</Text> : null}
          {onPress ? <ChevronRight size={20} color={colors.ink} /> : null}
        </View>
      }
    />
  );
  if (!onPress) return <View accessible>{row}</View>;
  return (
    <PressableRow onPress={onPress} accessibilityLabel={[point.title, point.text, value].filter(Boolean).join(", ")}>
      {row}
    </PressableRow>
  );
}
