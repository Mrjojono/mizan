import { useQuery } from "@tanstack/react-query";
import { fetchRecommendations, fetchPersonalAdvice } from "@/services/analytics";
import { useCustomerId } from "@/stores/authStore";

export function useRecommendations() {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["recommendations", customerId],
    queryFn: () => fetchRecommendations(customerId!),
    enabled: !!customerId,
  });
}

export function usePersonalAdvice() {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["personal-advice", customerId],
    queryFn: () => fetchPersonalAdvice(customerId!),
    enabled: !!customerId,
  });
}
