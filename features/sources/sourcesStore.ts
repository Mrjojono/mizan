import { useSyncExternalStore } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useAuthStore } from "@/stores/authStore";
import type { SmsSource } from "./sms/senders";

/** `sent` : nombre de messages envoyés. `until` : date du dernier message traité, par expéditeur. */
export type SmsState = { on: boolean; sent: number; until: Record<string, number> };
export type ManualAmounts = { income: number; fixed: number; other: number };

type Sources = {
  /** La question a été posée : on ne la repose pas à chaque ouverture. */
  asked: boolean;
  sms: Record<SmsSource, SmsState>;
  manual: ManualAmounts | null;
};
type Stored = Sources & { owner: string | null };

const OFF: SmsState = { on: false, sent: 0, until: {} };
const EMPTY: Sources = { asked: false, sms: { bank: OFF, mobileMoney: OFF }, manual: null };

const useStore = create<Stored>()(
  persist((): Stored => ({ ...EMPTY, owner: null }), {
    name: "mizan-sources",
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

const userId = () => useAuthStore.getState().userId;

/** L'accord vaut pour un compte : une autre personne sur le même téléphone repart de zéro. */
const ownedBy = (state: Stored, id: string | null): Sources => (id !== null && state.owner === id ? state : EMPTY);

export const getSources = () => ownedBy(useStore.getState(), userId());

export function useSources() {
  const id = useAuthStore((s) => s.userId);
  return ownedBy(useStore(), id);
}

export const updateSources = (patch: Partial<Sources>) =>
  useStore.setState((state) => ({ ...ownedBy(state, userId()), ...patch, owner: userId() }));

export function updateSms(source: SmsSource, patch: Partial<SmsState>) {
  const { sms } = getSources();
  updateSources({ sms: { ...sms, [source]: { ...sms[source], ...patch } } });
}

/** Faux tant que les choix enregistrés ne sont pas relus. */
export const useSourcesReady = () =>
  useSyncExternalStore(useStore.persist.onFinishHydration, useStore.persist.hasHydrated);
