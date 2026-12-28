import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { colors } from "@/theme";
import { ChallengeEnd } from "../components/ChallengeEnd";
import { GameFrame } from "../components/GameFrame";
import { answerView, askView, EMPTY_DRAFT } from "../components/questionViews";
import { Verdict } from "../components/Verdict";
import { useChallengeQuestions } from "../hooks/useChallengeQuestions";
import { useGame } from "../hooks/useGame";
import type { Question } from "../questions";

function Game({ questions }: { questions: Question[] }) {
  const game = useGame(questions);
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const { question, index, total, results, answered, won, wonCount } = game;

  if (game.finished) return <ChallengeEnd won={wonCount} total={total} />;
  const frame = { index, results, total };

  if (!answered) {
    const { background, body, footer } = askView(question, { draft, onDraft: setDraft, onAnswer: game.answer });
    return (
      <GameFrame {...frame} step={`${index}-ask`} background={background} footer={footer}>
        {body}
      </GameFrame>
    );
  }

  const { title, body } = answerView(question, draft, won);
  const next = () => {
    setDraft(EMPTY_DRAFT);
    game.next();
  };
  return (
    <GameFrame
      {...frame}
      step={`${index}-answer`}
      background={won ? colors.lagoon : colors.saffron}
      footer={<Button label={index === total - 1 ? "Voir mes cauris" : "Question suivante"} onPress={next} />}
    >
      <Verdict won={won} title={title} />
      {body}
    </GameFrame>
  );
}

/** Le défi du jour. On attend les chiffres : ils décident des questions. */
export function PlayScreen() {
  const { questions, isLoading } = useChallengeQuestions();
  if (isLoading)
    return (
      <View style={{ flex: 1, justifyContent: "center", backgroundColor: colors.lagoonSoft }}>
        <ActivityIndicator size="large" color={colors.ink} />
      </View>
    );
  return <Game questions={questions} />;
}
