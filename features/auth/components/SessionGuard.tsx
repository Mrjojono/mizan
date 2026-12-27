import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "../session";

/** Fin de session, voulue ou non : tous les écrans se ferment et la connexion s'ouvre. */
export function SessionGuard() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !isAuthenticated) {
      router.dismissTo("/");
      router.push("/(auth)/login");
    }
    wasOpen.current = isAuthenticated;
  }, [isAuthenticated, router]);

  return null;
}
