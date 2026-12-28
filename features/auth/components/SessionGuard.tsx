import { useEffect, useRef } from "react";
import { useRouter, useSegments } from "expo-router";
import { useAuth } from "../session";

/** Les seules pages visibles sans être connecté. `undefined` est l'accueil public. */
const PUBLIC = new Set<string | undefined>([
  undefined, "(auth)", "mfa-verify", "aide", "a-propos", "confidentialite", "lab", "replay", "+not-found",
]);

/**
 * Pas de session, pas d'écran privé : fin de session, voulue ou non, ou lien ouvert sans être connecté.
 * Tous les écrans se ferment et la connexion s'ouvre.
 */
export function SessionGuard() {
  const router = useRouter();
  const [area] = useSegments() as string[];
  const { isAuthenticated, isLoading, lost } = useAuth();
  // Une session refusée au démarrage s'explique une fois ; ensuite, « retour » reste possible.
  const explained = useRef(false);
  const blocked = !isLoading && !isAuthenticated && !PUBLIC.has(area);

  useEffect(() => {
    if (!lost) explained.current = false;
    const toExplain = lost && area === undefined && !explained.current;
    if (!blocked && !toExplain) return;
    explained.current = true;
    router.dismissTo("/");
    router.push("/(auth)/login");
  }, [area, blocked, lost, router]);

  return null;
}
