import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { colors } from "@/theme";
import { guessWins, heavierSide, orderWins, type Question } from "../questions";
import { DuelAnswer, DuelAsk } from "./Duel";
import { GuessAnswer, GuessAsk } from "./Guess";
import { OrderAnswer, OrderAsk } from "./Order";
import { TruthAnswer, TruthAsk } from "./Truth";

/** Réponse en cours de saisie. Seules deux questions en ont besoin. */
export type Draft = { bills: number; chosen: number[] };
export const EMPTY_DRAFT: Draft = { bills: 0, chosen: [] };

type AskProps = { draft: Draft; onDraft: (draft: Draft) => void; onAnswer: (won: boolean) => void };
type View = { background: string; body: ReactNode; footer?: ReactNode };

/** Ce que chaque question montre pendant qu'on y répond. */
export function askView(question: Question, { draft, onDraft, onAnswer }: AskProps): View {
  switch (question.kind) {
    case "guess":
      return {
        background: colors.lagoonSoft,
        body: <GuessAsk question={question} value={draft.bills} onChange={(bills) => onDraft({ ...draft, bills })} />,
        footer: (
          <Button
            label="Voir la vraie réponse"
            disabled={draft.bills === 0}
            onPress={() => onAnswer(guessWins(question.answer, draft.bills))}
          />
        ),
      };
    case "duel":
      return {
        background: colors.saffronSoft,
        body: <DuelAsk question={question} onChoose={(side) => onAnswer(side === heavierSide(question.sides))} />,
      };
    case "order":
      return {
        background: colors.mist,
        body: <OrderAsk question={question} chosen={draft.chosen} onChange={(chosen) => onDraft({ ...draft, chosen })} />,
        footer: (
          <Button
            label="Valider mon ordre"
            disabled={draft.chosen.length < question.steps.length}
            onPress={() => onAnswer(orderWins(draft.chosen))}
          />
        ),
      };
    case "truth":
      return {
        background: colors.saffronMist,
        body: <TruthAsk question={question} onChoose={(value) => onAnswer(value === question.answer)} />,
      };
  }
}

/** Le résultat en deux mots, puis l'explication. */
export function answerView(question: Question, draft: Draft, won: boolean): { title: string; body: ReactNode } {
  const missed = "Pas cette fois";
  switch (question.kind) {
    case "guess": {
      const title = draft.bills === question.answer ? "Pile le bon compte !" : "À un billet près !";
      return { title: won ? title : missed, body: <GuessAnswer question={question} given={draft.bills} /> };
    }
    case "duel":
      return { title: won ? "Bien vu !" : missed, body: <DuelAnswer question={question} /> };
    case "order":
      return { title: won ? "Le bon réflexe !" : missed, body: <OrderAnswer question={question} /> };
    case "truth": {
      const truth = question.answer ? "vrai" : "faux";
      return { title: won ? `C’est ${truth}, bien vu !` : `Non, c’est ${truth}`, body: <TruthAnswer question={question} /> };
    }
  }
}
