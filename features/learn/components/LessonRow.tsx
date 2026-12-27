import { StyleSheet, Text, View } from "react-native";
import { Check } from "lucide-react-native";
import { ListRow } from "@/components/ui/ListRow";
import { colors, radius, touchTarget, type } from "@/theme";
import type { LessonWithProgress } from "@/types/education";

/** Une leçon du parcours : faite, à faire maintenant, ou plus tard. Toutes s'ouvrent. */
export function LessonRow({ lesson, rank, current, onPress }: { lesson: LessonWithProgress; rank: number; current: boolean; onPress: () => void }) {
  const done = lesson.progress.completed;
  const time = lesson.estimatedMinutes ? `${lesson.estimatedMinutes} minutes` : "Quelques minutes";
  const text = done ? "Terminée" : current ? `À vous, ${time.toLowerCase()}` : time;
  return (
    <ListRow
      mark={
        <View style={[styles.mark, current && styles.current, done && styles.done]}>
          {done ? <Check size={22} strokeWidth={3} color={colors.white} /> : <Text style={styles.rank}>{rank}</Text>}
        </View>
      }
      title={lesson.title}
      text={text}
      onPress={onPress}
    />
  );
}

const styles = StyleSheet.create({
  mark: {
    width: touchTarget,
    height: touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.mist,
  },
  current: { backgroundColor: colors.saffron },
  done: { backgroundColor: colors.ink },
  rank: { ...type.bodyBold, color: colors.ink },
});
