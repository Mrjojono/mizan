import { isAxiosError } from "axios";

const OFFLINE = "Connexion impossible. Vérifiez votre réseau, puis réessayez.";

/** true quand le serveur n'a pas répondu du tout. */
export const isOffline = (error: unknown) => isAxiosError(error) && !error.response;

/** Message à montrer : celui du serveur s'il existe, sinon le nôtre. Jamais un texte technique. */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (isOffline(error)) return OFFLINE;
  if (!isAxiosError(error)) return fallback;
  const message: unknown = error.response?.data?.message;
  const first = Array.isArray(message) ? message[0] : message;
  return typeof first === "string" && first ? first : fallback;
}

/** Le serveur a répondu qu'il n'y a encore rien pour cette personne. */
export const isNotFound = (error: unknown) => isAxiosError(error) && error.response?.status === 404;
