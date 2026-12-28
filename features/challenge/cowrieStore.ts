import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useAuthStore } from "@/stores/authStore";
import { dayNumber } from "./questions";

/** `won` : questions gagnées le jour `day`. Une question ne rapporte qu'un cauri par jour. */
type Cowries = { total: number; day: number; won: string[]; finished: boolean };
type Stored = Cowries & { owner: string | null };

export const NECKLACE = 10;
const EMPTY: Cowries = { total: 0, day: 0, won: [], finished: false };

const useStore = create<Stored>()(
  persist((): Stored => ({ ...EMPTY, owner: null }), {
    name: "mizan-cowries",
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

/** Cauris de la personne connectée. Le total ne baisse jamais, le reste vaut pour aujourd'hui. */
function readFor(state: Stored, userId: string | null): Cowries {
  const mine = userId !== null && state.owner === userId ? state : EMPTY;
  const today = dayNumber(new Date());
  return mine.day === today ? mine : { ...EMPTY, total: mine.total, day: today };
}

export function useCowries() {
  const userId = useAuthStore((s) => s.userId);
  const { total, won, finished } = readFor(useStore(), userId);
  const inNecklace = total > 0 && total % NECKLACE === 0 ? NECKLACE : total % NECKLACE;
  return { total, won, finished, inNecklace, completed: Math.floor(total / NECKLACE) };
}

const update = (change: (mine: Cowries) => Partial<Cowries>) =>
  useStore.setState((state) => {
    const owner = useAuthStore.getState().userId;
    const mine = readFor(state, owner);
    return { ...mine, ...change(mine), owner };
  });

export const winCowrie = (questionId: string) =>
  update((mine) => (mine.won.includes(questionId) ? {} : { total: mine.total + 1, won: [...mine.won, questionId] }));

export const finishChallenge = () => update(() => ({ finished: true }));
