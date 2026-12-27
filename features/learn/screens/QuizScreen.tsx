import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { colors, type } from "@/theme";
import { ChoiceList } from "../components/ChoiceList";
import { LoadState } from "../components/LoadState";
import { QuizReview } from "../components/QuizReview";
import { StepsScreen } from "../components/StepsScreen";
import { useQuizPlayer } from "../hooks/useQuizPlayer";
import { lessonIdFrom } from "../lessonId";

export function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = useQuizPlayer(lessonIdFrom(id));
  const { question, questions, result } = player;

  if (!question) return <LoadState loading={player.loading} onRetry={player.retry} />;
  if (result) return <QuizReview questions={questions} result={result} onRestart={player.restart} />;

  return (
    <StepsScreen
      index={player.index}
      total={questions.length}
      footer={
        <>
          {player.error ? <FieldError message={player.error} /> : null}
          <Button
            label={player.isLast ? "Voir mon résultat" : "Question suivante"}
            disabled={!player.chosen}
            loading={player.submitting}
            onPress={player.next}
          />
        </>
      }
    >
      <Text accessibilityRole="header" style={styles.question}>
        {question.question}
      </Text>
      <ChoiceList choices={[...question.choices].sort((a, b) => a.order - b.order)} chosen={player.chosen} onChoose={player.choose} />
    </StepsScreen>
  );
}

const styles = StyleSheet.create({ question: { ...type.title1, color: colors.ink } });
