import { useRouter } from "expo-router";

/** Entrée dans l'app après une connexion ou une inscription. */
export function useEnterApp() {
  const router = useRouter();
  return () => {
    // L'écran d'entrée (WelcomeScreen) redirige vers la suite. Passer par lui vide la pile :
    // depuis l'accueil, « retour » quitte l'app au lieu de revenir à l'inscription.
    router.dismissTo("/");
  };
}
