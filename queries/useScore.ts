import { useQuery } from "@tanstack/react-query";
import { fetchScore, fetchScoreExplanation, fetchScoreHistory } from "@/services/analytics";
import { useCustomerId } from "@/stores/authStore";

export function useScore() {
  const customerId = useCustomerId();

  return useQuery({
    queryKey: ["score", customerId],
    queryFn: () => fetchScore(customerId!),
    enabled: !!customerId,
  });
}

export function useScoreExplanation() {
  const customerId = useCustomerId();

  return useQuery({
    queryKey: ["score-explanation", customerId],
    queryFn: () => fetchScoreExplanation(customerId!),
    enabled: !!customerId,
  });
}

export function useScoreHistory() {
  const customerId = useCustomerId();

  return useQuery({
    queryKey: ["score-history", customerId],
    queryFn: () => fetchScoreHistory(customerId!),
    enabled: !!customerId,
  });
}
