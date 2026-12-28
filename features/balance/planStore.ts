import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { currentMonth, monthYear } from "@/lib/dates";
import { useAuthStore } from "@/stores/authStore";

/** `scope` : une personne et un mois. Un nouveau mois repart avec un plan vierge. */
type Plan = { scope: string; done: string[] };

const useStore = create<Plan>()(
  persist((): Plan => ({ scope: "", done: [] }), {
    name: "mizan-plan",
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

const scopeOf = (userId: string | null) => `${userId ?? ""}:${monthYear(currentMonth())}`;

/** Gestes cochés ce mois-ci. Ils restent dans le téléphone : le serveur n'a pas de place pour eux. */
export function useDoneGestures() {
  const scope = scopeOf(useAuthStore((s) => s.userId));
  const plan = useStore();
  const done = plan.scope === scope ? plan.done : [];
  const toggle = (id: string) =>
    useStore.setState({ scope, done: done.includes(id) ? done.filter((other) => other !== id) : [...done, id] });
  return { done, toggle };
}
