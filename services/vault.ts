import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

/**
 * Coffre chiffré du téléphone (Keystore d'Android, trousseau d'iOS) : jetons et identité.
 * Rien de tout ça ne doit retourner dans AsyncStorage, qui est lisible en clair.
 */
const SECRETS = ["accessToken", "refreshToken", "user", "mfaToken", "mfaContact"] as const;
export type Secret = (typeof SECRETS)[number];

const MOVED = "vaultReady";
/** Jamais copié vers un autre appareil par une sauvegarde. */
const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

/** Range dans le coffre ce que les anciennes versions gardaient en clair. */
async function moveOldSecrets() {
  if (await AsyncStorage.getItem(MOVED)) return;
  for (const key of SECRETS) {
    const old = await AsyncStorage.getItem(key);
    // Le trousseau d'iOS survit à une désinstallation : sans ancienne valeur, on repart de zéro.
    await (old ? SecureStore.setItemAsync(key, old, options) : SecureStore.deleteItemAsync(key, options));
  }
  await AsyncStorage.multiRemove([...SECRETS]);
  await AsyncStorage.setItem(MOVED, "1");
}

let moving: Promise<void> | null = null;
function ready() {
  moving ??= moveOldSecrets().catch((error) => {
    moving = null;
    throw error;
  });
  return moving;
}

/** Une valeur illisible vaut une valeur absente : la personne se reconnecte. */
export async function readSecret(key: Secret): Promise<string | null> {
  try {
    await ready();
    return await SecureStore.getItemAsync(key, options);
  } catch {
    return null;
  }
}

export async function writeSecret(key: Secret, value: string) {
  await ready();
  await SecureStore.setItemAsync(key, value, options);
}

export async function eraseSecrets(...keys: Secret[]) {
  await ready();
  await Promise.all(keys.map((key) => SecureStore.deleteItemAsync(key, options)));
}
