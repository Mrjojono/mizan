import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowUpRight } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { NoteCard } from "@/components/ui/NoteCard";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { Section } from "@/components/ui/Section";
import { Skeleton } from "@/components/ui/Skeleton";
import { useScore } from "@/queries/useScore";
import { colors, space, type } from "@/theme";
import { LevelBar } from "../components/LevelBar";
import { usePlan } from "../hooks/usePlan";
import { PARTS, partsOf, pointsText, type PartId } from "../score";

/** Un poids du score : ce qu'il rapporte, pourquoi, et comment le faire monter. */
export function PartScreen() {
  const router = useRouter();
  const { part: id } = useLocalSearchParams<{ part: string }>();
  const { data, isLoading } = useScore();
  const { gestures } = usePlan();
  const part = data ? partsOf(data).find((item) => item.id === id) : undefined;
  const best = gestures.find((gesture) => gesture.component === id && !gesture.done);

  if (isLoading) return <FormScreen title={PARTS[id as PartId]?.name ?? "Votre équilibre"} footer={null}><Skeleton rows={3} /></FormScreen>;
  if (!part) return <FormScreen title="Ce détail n’est pas disponible" subtitle="Revenez en arrière, puis réessayez." footer={null} />;
  const { owned, plural } = PARTS[part.id];

  return (
    <FormScreen
      title={`${owned} ${plural ? "rapportent" : "rapporte"} ${pointsText(part)}`}
      subtitle={part.message}
      footer={<Button label="Voir mon plan" onPress={() => router.push("/conseils")} />}
    >
      <LevelBar part={part} />
      {part.tips.length > 0 ? (
        <Section title="Ce qui aide">
          {part.tips.map((tip) => (
            <View key={tip} accessible style={styles.tip}>
              <RoundIcon tone="good" icon={(p) => <ArrowUpRight {...p} />} />
              <Text style={styles.text}>{tip}</Text>
            </View>
          ))}
        </Section>
      ) : null}
      {best ? <NoteCard tone="attention" title={best.title} text={best.message} /> : null}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  tip: { flexDirection: "row", alignItems: "center", gap: space.md },
  text: { ...type.body, flex: 1, color: colors.ink },
});
