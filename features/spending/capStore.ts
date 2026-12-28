import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useAuthStore } from "@/stores/authStore";

type Caps = Record<string, number>;

const NONE: Caps = {};

const useStore = create<{ byPerson: Record<string, Caps> }>()(
  persist(() => ({ byPerson: {} }), {
    name: "mizan-caps",
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

/** Plafonds par catégorie, pour chaque mois. Ils restent dans le téléphone : le serveur n'a pas de place pour eux. */
export function useCaps() {
  const person = useAuthStore((s) => s.userId) ?? "";
  const caps = useStore((s) => s.byPerson[person]) ?? NONE;
  const save = (next: Caps) => useStore.setState((s) => ({ byPerson: { ...s.byPerson, [person]: next } }));
  return {
    caps,
    setCap: (category: string, amount: number) => save({ ...caps, [category]: amount }),
    removeCap: (category: string) => save(Object.fromEntries(Object.entries(caps).filter(([key]) => key !== category))),
  };
}
