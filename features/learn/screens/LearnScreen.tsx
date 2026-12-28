import { StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { Sparkles } from "lucide-react-native";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { TabScreen } from "@/components/ui/TabScreen";
import { Skeleton } from "@/components/ui/Skeleton";
import { ChallengeCard } from "@/features/challenge/components/ChallengeCard";
import { CowrieRow } from "@/features/challenge/components/CowrieRow";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { useEducationPaths, useRecommendedLessons } from "@/queries/useEducation";
import { colors, type } from "@/theme";
import { PathRow } from "../components/PathRow";

const SUGGESTED = 2;

/** Onglet Apprendre : le défi du jour, les cauris, puis les parcours. */
export function LearnScreen() {
  const router = useRouter();
  const refresh = useRefresh();
  const paths = useEducationPaths();
  const suggested = useRecommendedLessons().data?.slice(0, SUGGESTED) ?? [];
  const list = [...(paths.data ?? [])].sort((a, b) => a.order - b.order);

  return (
    <TabScreen onRefresh={refresh}>
      <Text accessibilityRole="header" style={styles.title}>
        Apprendre
      </Text>
      <ChallengeCard />
      <CowrieRow />
      {suggested.length > 0 ? (
        <Section title="Pour vous">
          {suggested.map((lesson) => (
            <ListRow
              key={lesson.lessonId}
              icon={(p) => <Sparkles {...p} />}
              tone="good"
              title={lesson.lessonTitle}
              text={lesson.pathTitle}
              onPress={() => router.push({ pathname: "/education/lesson/[id]", params: { id: lesson.lessonId } })}
            />
          ))}
        </Section>
      ) : null}
      <Section title="Tous les parcours">
        {paths.isLoading ? <Skeleton rows={3} /> : null}
        {list.map((path) => (
          <PathRow key={path.id} path={path} />
        ))}
        {!paths.isLoading && list.length === 0 ? (
          <Text style={styles.text}>
            {paths.error
              ? "Les parcours n’ont pas pu être chargés. Tirez vers le bas pour réessayer."
              : "Les premiers parcours arrivent bientôt. Le défi du jour, lui, est prêt."}
          </Text>
        ) : null}
      </Section>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.title1, color: colors.ink },
  text: { ...type.body, color: colors.muted },
});
