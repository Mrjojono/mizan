import { create } from "zustand";

/** `opened` passe à true quand l'écran de lancement commence à s'ouvrir sur l'app. */
export const useLaunchStore = create<{ opened: boolean }>(() => ({ opened: false }));
