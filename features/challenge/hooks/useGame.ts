import { useState } from "react";
import { haptic } from "@/motion";
import { finishChallenge, winCowrie } from "../cowrieStore";
import type { Question } from "../questions";

/** Déroulé d'une partie : question, réponse, suivante. Les questions sont figées au départ. */
export function useGame(today: Question[]) {
  const [questions] = useState(today);
  const [index, setIndex] = useState(0);
  /** Une case par question : gagnée, ratée, ou pas encore jouée. */
  const [results, setResults] = useState<boolean[]>([]);
  const question = questions[index];
  const answered = results.length > index;

  const answer = (won: boolean) => {
    if (answered) return;
    setResults([...results, won]);
    if (won) {
      winCowrie(question.id);
      haptic.success();
    } else haptic.drop();
    if (index === questions.length - 1) finishChallenge();
  };

  return {
    question,
    index,
    total: questions.length,
    results,
    answered,
    won: results[index] ?? false,
    wonCount: results.filter(Boolean).length,
    finished: index >= questions.length,
    answer,
    next: () => setIndex(index + 1),
  };
}

export type Game = ReturnType<typeof useGame>;
