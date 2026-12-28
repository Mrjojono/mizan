import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchPreferences,
  updatePreferences,
  type NotificationPreferences,
} from "@/services/notifications";

const PREFERENCES_KEY = ["notification-preferences"];

export function usePreferences() {
  return useQuery({
    queryKey: PREFERENCES_KEY,
    queryFn: fetchPreferences,
    staleTime: 60_000,
  });
}

export function useUpdatePreferences() {
  const queries = useQueryClient();

  return useMutation({
    mutationFn: updatePreferences,
    onMutate: async (change) => {
      await queries.cancelQueries({ queryKey: PREFERENCES_KEY });
      const before = queries.getQueryData<NotificationPreferences>(PREFERENCES_KEY);
      if (before) {
        const next = { ...before, ...change, types: { ...before.types, ...change.types } };
        queries.setQueryData(PREFERENCES_KEY, next);
      }
      return { before };
    },
    onError: (_error, _change, context) => queries.setQueryData(PREFERENCES_KEY, context?.before),
    onSettled: () => queries.invalidateQueries({ queryKey: PREFERENCES_KEY }),
  });
}
