import { useState } from "react";
import { getErrorMessage } from "@/lib/errors";
import { haptic } from "@/motion";
import { useQuizByLesson, useSubmitQuiz } from "@/queries/useEducation";

/** Quiz de fin de leçon. Le serveur corrige à la fin : aucune réponse n'est connue avant. */
export function useQuizPlayer(lessonId: string) {
  const query = useQuizByLesson(lessonId);
  const submit = useSubmitQuiz();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const quiz = query.data?.quiz;
  const questions = [...(quiz?.questions ?? [])].sort((a, b) => a.order - b.order);
  const question = questions[index];
  const isLast = index === questions.length - 1;

  const next = () => {
    if (!isLast) return setIndex(index + 1);
    if (!quiz) return;
    submit.mutate(
      { id: quiz.id, answers: questions.map(({ id }) => ({ questionId: id, choiceId: answers[id] })) },
      { onSuccess: ({ passed }) => (passed ? haptic.success() : haptic.drop()) },
    );
  };

  return {
    questions,
    question,
    index,
    isLast,
    chosen: question ? (answers[question.id] ?? null) : null,
    choose: (choiceId: string) => question && setAnswers({ ...answers, [question.id]: choiceId }),
    next,
    answers,
    result: submit.data ?? null,
    submitting: submit.isPending,
    error: submit.error ? getErrorMessage(submit.error, "Vos réponses n’ont pas pu être envoyées. Réessayez.") : null,
    restart: () => {
      submit.reset();
      setAnswers({});
      setIndex(0);
    },
    loading: query.isLoading,
    retry: () => void query.refetch(),
  };
}
