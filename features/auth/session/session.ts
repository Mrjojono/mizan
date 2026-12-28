import { isOffline } from "@/lib/errors";
import { queryClient } from "@/lib/queryClient";
import { markSessionValid } from "@/services/api";
import { unregisterFromPushNotifications } from "@/services/push";
import { notificationSocket } from "@/services/socket";
import {
  clearAuth,
  clearMfaToken,
  getAccessToken,
  getMfaContact,
  getMfaToken,
  getRefreshToken,
  getUser,
  saveUser,
  setTokens,
} from "@/services/storage";
import { useAuthStore } from "@/stores/authStore";
import { initSocketToStore, useNotificationStore } from "@/stores/notificationStore";
import type { User } from "@/types/auth";
import { getCurrentUser, refreshTokens, revokeSession } from "../api";

export type Credentials = { accessToken: string; refreshToken: string; user: User };
/** `lost` : le serveur a refusé la session, la personne n'a pas choisi de partir. */
export type StoredSession = { user: User | null; mfaContact: string | null; lost?: boolean };

const SIGNED_OUT: StoredSession = { user: null, mfaContact: null };

function identify(user: User) {
  useAuthStore.getState().setUserId(user.id);
  useAuthStore.getState().setBankCustomerId(user.bankCustomerId ?? null);
}

/** La même personne, avec de nouvelles informations : ses chiffres sont redemandés. */
export async function replaceUser(user: User) {
  await saveUser(user);
  identify(user);
  void queryClient.invalidateQueries();
}

function connect(user: User, accessToken: string) {
  identify(user);
  notificationSocket.connect(accessToken);
  initSocketToStore();
}

function isExpired(token: string) {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const { exp } = JSON.parse(atob(payload));
  return !!exp && exp * 1000 < Date.now();
}

/** Renvoie un jeton utilisable, rafraîchi si besoin. Lance une erreur si la session est finie. */
async function getValidToken(token: string) {
  if (!isExpired(token)) return token;
  const refreshToken = await getRefreshToken();
  if (!refreshToken) throw new Error("no refresh token");
  const fresh = await refreshTokens(refreshToken);
  await setTokens(fresh.accessToken, fresh.refreshToken ?? refreshToken);
  return fresh.accessToken;
}

/** Une seule porte d'entrée pour la connexion, la double vérification et l'inscription. */
export async function openSession({ accessToken, refreshToken, user }: Credentials) {
  queryClient.clear();
  await clearMfaToken();
  await setTokens(accessToken, refreshToken);
  await saveUser(user);
  markSessionValid();
  connect(user, accessToken);
}

/** Efface du téléphone tout ce qui appartient à la personne. */
async function forget() {
  await clearAuth();
  useNotificationStore.getState().clear();
  useAuthStore.getState().clearAuth();
}

export async function restoreSession(): Promise<StoredSession> {
  const stored = await getAccessToken();
  if (!stored) {
    const pending = await getMfaToken();
    return pending ? { user: null, mfaContact: await getMfaContact() } : SIGNED_OUT;
  }
  try {
    const token = await getValidToken(stored);
    const user = await getCurrentUser();
    await saveUser(user);
    connect(user, token);
    return { user, mfaContact: null };
  } catch (error) {
    // Sans réseau, on garde la session : seul un refus du serveur déconnecte.
    const user = isOffline(error) ? await getUser<User>() : null;
    if (user) return { user, mfaContact: null };
    await forget();
    return { ...SIGNED_OUT, lost: true };
  }
}

export async function closeSession() {
  // Avant tout le reste : cette demande a besoin d'une session encore ouverte.
  await unregisterFromPushNotifications();
  const refreshToken = await getRefreshToken();
  if (refreshToken) await revokeSession(refreshToken).catch(() => {});
  notificationSocket.disconnect();
  await forget();
  // Les écrans encore ouverts gardent leurs chiffres le temps de se fermer : les vider ici les ferait
  // redemander au serveur. Le reste part tout de suite, et openSession() vide tout pour la personne suivante.
  queryClient.removeQueries({ type: "inactive" });
}
