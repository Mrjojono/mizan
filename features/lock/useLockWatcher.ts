import { useEffect } from "react";
import { AppState } from "react-native";
import { loadLock, lock } from "./lockStore";

const AWAY_MS = Number(process.env.EXPO_PUBLIC_BIOMETRIC_TIMEOUT_MS) || 30_000;

/** Verrouille au démarrage, puis après un moment passé hors de l'app. */
export function useLockWatcher() {
  useEffect(() => {
    void loadLock();
    let leftAt: number | null = null;
    const watcher = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        if (leftAt !== null && Date.now() - leftAt >= AWAY_MS) lock();
        leftAt = null;
      } else leftAt ??= Date.now();
    });
    return () => watcher.remove();
  }, []);
}
