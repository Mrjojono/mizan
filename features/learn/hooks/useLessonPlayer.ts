import { useState } from "react";
import { useRouter } from "expo-router";
import { getErrorMessage } from "@/lib/errors";
import { haptic } from "@/motion";
import { useCompleteLesson, useLesson, useQuizByLesson } from "@/queries/useEducation";
import { toPages } from "../pages";

/** Lecture d'une leçon : page par page, puis enregistrée comme terminée. */
export function useLessonPlayer(id: string) {
  const router = useRouter();
  const lesson = useLesson(id);
  const quiz = useQuizByLesson(id);
  const complete = useCompleteLesson();
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);

  const pages = lesson.data ? toPages(lesson.data) : [];
  const page = pages[index];
  const isLast = index >= pages.length - 1;
  const hasQuiz = (quiz.data?.quiz?.questions.length ?? 0) > 0;

  const choose = (choice: string) => {
    if (page?.kind !== "ask" || chosen !== null) return;
    setChosen(choice);
    if (Number(choice) === page.correct) haptic.success();
    else haptic.drop();
  };

  const finish = async () => {
    try {
      if (!lesson.data?.progress.completed) await complete.mutateAsync(id);
    } catch {
      return; // Le message est affiché, le bouton reste là pour réessayer.
    }
    if (hasQuiz) router.replace({ pathname: "/education/quiz/[id]", params: { id } });
    else router.back();
  };

  const next = () => {
    if (isLast) return void finish();
    setChosen(null);
    setIndex(index + 1);
  };

  return {
    title: lesson.data?.title ?? "",
    page,
    index,
    total: pages.length,
    chosen,
    choose,
    next,
    label: !isLast ? "Continuer" : hasQuiz ? "Jouer avec cette idée" : "Terminer la leçon",
    waiting: page?.kind === "ask" && chosen === null,
    saving: complete.isPending,
    error: complete.error ? getErrorMessage(complete.error, "La leçon n’a pas pu être enregistrée. Réessayez.") : null,
    // Le quiz décide du dernier bouton : on l'attend pour ne pas le changer sous le doigt.
    loading: lesson.isLoading || quiz.isLoading,
    failed: !lesson.data,
    retry: () => void lesson.refetch(),
  };
}
