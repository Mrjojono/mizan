import { useCallback, useEffect } from "react";
import { AppState } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import { countSent, syncSms } from "../sms/sync";

/** Envoie les nouveaux SMS, puis rafraîchit les chiffres seulement s'il y en avait. */
export function useSyncNow() {
  const queries = useQueryClient();
  return useCallback(async () => {
    const before = countSent();
    try {
      await syncSms();
    } catch {
      // Sans réseau ou serveur indisponible : les messages partiront la prochaine fois.
    }
    if (countSent() !== before) await queries.invalidateQueries();
  }, [queries]);
}

/** À l'ouverture de l'accueil et à chaque retour dans l'app. */
export function useAutoSync() {
  const syncNow = useSyncNow();
  useEffect(() => {
    void syncNow();
    const watcher = AppState.addEventListener("change", (state) => {
      if (state === "active") void syncNow();
    });
    return () => watcher.remove();
  }, [syncNow]);
}

/** Tirer pour rafraîchir : les SMS d'abord, puis tous les chiffres affichés. */
export function useRefresh() {
  const queries = useQueryClient();
  const syncNow = useSyncNow();
  return useCallback(async () => {
    await syncNow();
    await queries.invalidateQueries();
  }, [queries, syncNow]);
}
