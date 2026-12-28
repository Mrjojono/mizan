import AsyncStorage from "@react-native-async-storage/async-storage";
import * as LocalAuthentication from "expo-local-authentication";
import { create } from "zustand";

/** Même clé qu'avant : le choix déjà fait est gardé. */
const KEY = "biometricEnabled";

type Kind = "face" | "finger" | "code";
type LockState = {
  /** false tant que le réglage n'est pas lu : l'app reste couverte. */
  ready: boolean;
  enabled: boolean;
  locked: boolean;
  /** Ce que le téléphone propose. null : aucun verrouillage d'écran réglé. */
  kind: Kind | null;
};

export const useLock = create<LockState>()(() => ({ ready: false, enabled: false, locked: false, kind: null }));

async function detectKind(): Promise<Kind | null> {
  const { AuthenticationType, SecurityLevel } = LocalAuthentication;
  const level = await LocalAuthentication.getEnrolledLevelAsync();
  if (level === SecurityLevel.NONE) return null;
  if (level === SecurityLevel.SECRET) return "code";
  const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
  return types.includes(AuthenticationType.FINGERPRINT) ? "finger" : "face";
}

/** Au démarrage : verrouille si la personne l'a choisi et que le téléphone sait déverrouiller. */
export async function loadLock() {
  const [kind, saved] = await Promise.all([detectKind().catch(() => null), AsyncStorage.getItem(KEY)]);
  const enabled = saved === "true" && kind !== null;
  useLock.setState({ kind, enabled, locked: enabled, ready: true });
}

let asking = false;
let provenAt = 0;
const JUST_PROVEN_MS = 2_000;

/** Le code du téléphone reste possible : un doigt mouillé ne bloque personne. */
async function askPhone(message: string) {
  asking = true;
  try {
    const answer = await LocalAuthentication.authenticateAsync({ promptMessage: message, cancelLabel: "Annuler" });
    if (answer.success) provenAt = Date.now();
    return answer.success;
  } catch {
    return false;
  } finally {
    asking = false;
  }
}

export async function unlock() {
  const ok = await askPhone("Ouvrir Mizan");
  if (ok) useLock.setState({ locked: false });
  return ok;
}

/** Le code du téléphone s'ouvre par-dessus l'app : en revenir ne doit pas verrouiller à nouveau. */
export function lock() {
  if (asking || Date.now() - provenAt < JUST_PROVEN_MS) return;
  useLock.setState(({ enabled }) => ({ locked: enabled }));
}
export const releaseLock = () => useLock.setState({ locked: false });

/** Activer ou couper demande le doigt : sinon, n'importe qui pourrait couper le verrou. */
export async function setLockEnabled(enabled: boolean) {
  const ok = await askPhone(enabled ? "Activer le verrouillage" : "Couper le verrouillage");
  if (!ok) return;
  await AsyncStorage.setItem(KEY, String(enabled));
  useLock.setState({ enabled });
}
