import { StyleSheet, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { PressableRow } from "@/motion";
import { colors, space, touchTarget, type } from "@/theme";
import { levelText, PARTS, pointsText, type Part } from "../score";
import { LevelBar } from "./LevelBar";

/** Un des quatre poids du score. Ouvre son détail. */
export function PartRow({ part, index, onPress }: { part: Part; index: number; onPress: () => void }) {
  const { name } = PARTS[part.id];
  const level = levelText(part.level);
  return (
    <PressableRow
      onPress={onPress}
      accessibilityLabel={[name, level, pointsText(part)].filter(Boolean).join(", ")}
      style={styles.row}
    >
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.level}>{level}</Text>
        </View>
        <LevelBar part={part} index={index} />
        <Text style={styles.level}>{pointsText(part)}</Text>
      </View>
      <ChevronRight size={20} color={colors.ink} />
    </PressableRow>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md, minHeight: touchTarget },
  body: { flex: 1, gap: space.sm },
  line: { flexDirection: "row", justifyContent: "space-between", gap: space.md },
  name: { ...type.bodyBold, color: colors.ink },
  level: { ...type.small, color: colors.muted },
});
