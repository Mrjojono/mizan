import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Check, RotateCcw } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { Point } from "@/components/ui/Point";
import { goodAnswers } from "@/lib/words";
import { space } from "@/theme";
import type { QuizPublicQuestion, QuizResult } from "@/types/education";

type Props = { questions: QuizPublicQuestion[]; result: QuizResult; onRestart: () => void };

/** Résultat du quiz : chaque question, avec son explication. */
export function QuizReview({ questions, result, onRestart }: Props) {
  const router = useRouter();
  const right = result.answers.filter((answer) => answer.isCorrect).length;
  const total = questions.length;

  return (
    <FormScreen
      onBack={null}
      title={result.passed ? "Idée retenue" : "Encore un essai ?"}
      subtitle={right === 0 ? `Aucune bonne réponse sur ${total}. Les explications sont là.` : `${goodAnswers(right)} sur ${total}.`}
      footer={
        <>
          <Button label="Revenir aux leçons" onPress={() => router.back()} />
          {right < total ? <Button variant="link" label="Refaire le quiz" onPress={onRestart} /> : null}
        </>
      }
    >
      <View style={styles.list}>
        {questions.map((question) => {
          const answer = result.answers.find(({ questionId }) => questionId === question.id);
          const Icon = answer?.isCorrect ? Check : RotateCcw;
          const given = question.choices.find(({ id }) => id === answer?.choiceId)?.text;
          return (
            <View key={question.id} accessible accessibilityLabel={`${question.question} ${answer?.isCorrect ? "Bonne réponse" : "À revoir"}. ${question.explanation ?? ""}`}>
              <Point
                icon={(p) => <Icon {...p} />}
                tone={answer?.isCorrect ? "good" : "spent"}
                title={question.question}
                text={[given ? `Votre réponse : ${given}.` : "", question.explanation ?? ""].filter(Boolean).join(" ")}
              />
            </View>
          );
        })}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({ list: { gap: space.lg, paddingTop: space.md } });
