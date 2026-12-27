import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { FormScreen } from "@/components/ui/FormScreen";
import { NoteCard } from "@/components/ui/NoteCard";
import { colors, type } from "@/theme";
import { ChoiceList } from "../components/ChoiceList";
import { LoadState } from "../components/LoadState";
import { ReadPage } from "../components/ReadPage";
import { StepsScreen } from "../components/StepsScreen";
import { useLessonPlayer } from "../hooks/useLessonPlayer";
import { lessonIdFrom } from "../lessonId";

export function LessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = useLessonPlayer(lessonIdFrom(id));
  const { page, chosen } = player;

  if (player.loading || player.failed) return <LoadState loading={player.loading} onRetry={player.retry} />;
  if (!page)
    return (
      <FormScreen
        title={player.title}
        subtitle="Cette leçon n’a pas encore de contenu."
        footer={<Button label="Revenir" onPress={() => router.back()} />}
      />
    );

  return (
    <StepsScreen
      index={player.index}
      total={player.total}
      footer={
        <>
          {player.error ? <FieldError message={player.error} /> : null}
          <Button label={player.label} disabled={player.waiting} loading={player.saving} onPress={player.next} />
        </>
      }
    >
      {page.kind === "read" ? (
        <ReadPage page={page} lesson={player.title} />
      ) : (
        <>
          <Text accessibilityRole="header" style={styles.question}>
            {page.question}
          </Text>
          <ChoiceList
            choices={page.choices.map((text, index) => ({ id: String(index), text }))}
            chosen={chosen}
            correct={chosen === null ? null : String(page.correct)}
            onChoose={player.choose}
          />
          {chosen !== null ? (
            <NoteCard title={Number(chosen) === page.correct ? "C’est ça" : "Pas tout à fait"} text={page.explanation} />
          ) : null}
        </>
      )}
    </StepsScreen>
  );
}

const styles = StyleSheet.create({ question: { ...type.title1, color: colors.ink } });
