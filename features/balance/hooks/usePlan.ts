import { useRecommendations } from "@/queries/useRecommendations";
import type { Recommendation } from "@/types/analytics";
import { useDoneGestures } from "../planStore";

const RANK: Record<Recommendation["priority"], number> = { HIGH: 0, MEDIUM: 1, LOW: 2 };

/** Le plan du mois : les conseils du serveur, du plus utile au moins utile, et ce qui est coché. */
export function usePlan() {
  const { data, isLoading, error, refetch } = useRecommendations();
  const { done, toggle } = useDoneGestures();

  const gestures = [...(data?.recommendations ?? [])]
    .sort((a, b) => RANK[a.priority] - RANK[b.priority])
    .map((advice) => {
      const id = `${advice.component}:${advice.trigger}`;
      return { ...advice, id, done: done.includes(id) };
    });

  return { gestures, doneCount: gestures.filter((g) => g.done).length, toggle, isLoading, error, refetch };
}

export type Gesture = ReturnType<typeof usePlan>["gestures"][number];
