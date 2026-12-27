import { useQuery, useMutation, useQueryClient, useQueries } from "@tanstack/react-query";
import {
  fetchSavingsGoals,
  createSavingsGoal,
  updateSavingsGoal,
  deleteSavingsGoal,
  CreateSavingsGoalDto,
  UpdateSavingsGoalDto,
} from "@/services/savings";
import {
  fetchSavingsRate,
  fetchSavingsFrequency,
  fetchSavingsRetention,
} from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

export function useSavingsGoals() {
  return useQuery({
    queryKey: ["savings-goals"],
    queryFn: fetchSavingsGoals,
  });
}

export function useCreateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSavingsGoalDto) => createSavingsGoal(data),
    // Rendu à l'écran seulement quand la liste est à jour.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["savings-goals"] }),
  });
}

export function useUpdateSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: { id: string; data: UpdateSavingsGoalDto }) =>
      updateSavingsGoal(params.id, params.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["savings-goals"] }),
  });
}

export function useDeleteSavingsGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSavingsGoal(id),
    // Rendu à l'écran seulement quand la liste est à jour.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["savings-goals"] }),
  });
}

/** Part gardée chaque mois, et ce qui reste après les dépenses. */
export function useSavingsRate() {
  const customerId = useAuthStore((s) => s.bankCustomerId);
  return useQuery({
    queryKey: ["savings-rate-ind", customerId],
    queryFn: () => fetchSavingsRate(customerId!),
    enabled: !!customerId,
  });
}

/** Régularité et durée de l'épargne. Chacune peut manquer. */
export function useSavingsHabits() {
  const customerId = useAuthStore((s) => s.bankCustomerId);
  const enabled = !!customerId;
  const [frequency, retention] = useQueries({
    queries: [
      { queryKey: ["savings-freq-ind", customerId], queryFn: () => fetchSavingsFrequency(customerId!, { months: 6 }), enabled },
      { queryKey: ["savings-ret-ind", customerId], queryFn: () => fetchSavingsRetention(customerId!, { months: 3 }), enabled },
    ],
  });
  return { frequency: frequency.data, retention: retention.data };
}
