import AsyncStorage from "@react-native-async-storage/async-storage";
import { eraseSecrets, readSecret, writeSecret } from "./vault";

const MFA_NUDGE_SHOWN = "mfaNudgeShown";

export const getAccessToken = () => readSecret("accessToken");
export const getRefreshToken = () => readSecret("refreshToken");

export async function setTokens(accessToken: string, refreshToken: string) {
  await writeSecret("accessToken", accessToken);
  await writeSecret("refreshToken", refreshToken);
}

export const saveUser = (user: object) => writeSecret("user", JSON.stringify(user));

export async function getUser<T>(): Promise<T | null> {
  const raw = await readSecret("user");
  return raw ? JSON.parse(raw) : null;
}

export const clearAuth = () => eraseSecrets("accessToken", "refreshToken", "user", "mfaToken", "mfaContact");

export async function setMfaToken(token: string, contact: string) {
  await writeSecret("mfaToken", token);
  await writeSecret("mfaContact", contact);
}

export const getMfaToken = () => readSecret("mfaToken");
export const getMfaContact = () => readSecret("mfaContact");
export const clearMfaToken = () => eraseSecrets("mfaToken", "mfaContact");

export const getMfaNudgeShown = async () => (await AsyncStorage.getItem(MFA_NUDGE_SHOWN)) === "true";
export const setMfaNudgeShown = () => AsyncStorage.setItem(MFA_NUDGE_SHOWN, "true");
