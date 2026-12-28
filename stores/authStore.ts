import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface OfflineCache {
  lastSync: string | null;
  dataVersion: number;
}

interface AuthState {
  /** Personne connectée. Sert à garder ses choix à part sur un téléphone partagé. */
  userId: string | null;
  bankCustomerId: string | null;
  offlineCache: OfflineCache;
  setUserId: (id: string | null) => void;
  setBankCustomerId: (id: string | null) => void;
  updateOfflineCache: () => void;
  clearAuth: () => void;
}

const INITIAL_OFFLINE_CACHE: OfflineCache = {
  lastSync: null,
  dataVersion: 1,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      userId: null,
      bankCustomerId: null,
      offlineCache: INITIAL_OFFLINE_CACHE,

      setUserId: (id) => set({ userId: id }),

      setBankCustomerId: (id) => set({ bankCustomerId: id }),

      updateOfflineCache: () =>
        set((state) => ({
          offlineCache: {
            ...state.offlineCache,
            lastSync: new Date().toISOString(),
          },
        })),

      clearAuth: () =>
        set({ userId: null, bankCustomerId: null, offlineCache: INITIAL_OFFLINE_CACHE }),
    }),
    {
      name: "ora-auth",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

/** Sous quel identifiant demander les chiffres. Sans compte bancaire, c'est celui de la personne. */
export const useCustomerId = () => useAuthStore((s) => s.bankCustomerId ?? s.userId);
