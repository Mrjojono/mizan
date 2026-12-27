import { PermissionsAndroid, Platform } from "react-native";
import SmsAndroid from "react-native-get-sms-android";
import type { SmsMessage } from "./filter";
import { senderCondition, type SmsSource } from "./senders";

/** iPhone ne laisse aucune app lire les SMS. */
export const canReadSms = Platform.OS === "android";

export type SmsPermission = "granted" | "denied" | "blocked";
const READ_SMS = PermissionsAndroid.PERMISSIONS.READ_SMS;

export const hasSmsPermission = async () => canReadSms && (await PermissionsAndroid.check(READ_SMS));

/** « blocked » : Android ne posera plus la question, il faut passer par les réglages. */
export async function askSmsPermission(): Promise<SmsPermission> {
  if (!canReadSms) return "blocked";
  const answer = await PermissionsAndroid.request(READ_SMS);
  if (answer === PermissionsAndroid.RESULTS.GRANTED) return "granted";
  return answer === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN ? "blocked" : "denied";
}

/** Messages d'une source, du plus ancien au plus récent. `since` : la date de reprise de chaque expéditeur. */
export function readSms(source: SmsSource, since: (sender: string) => number): Promise<SmsMessage[]> {
  const filter = {
    box: "inbox",
    selection: senderCondition(source, since),
    sortOrder: "date ASC",
  };
  return new Promise((resolve, reject) => {
    SmsAndroid.list(
      JSON.stringify(filter),
      (error: string) => reject(new Error(error)),
      (_count: number, json: string) => {
        const rows: SmsMessage[] = JSON.parse(json);
        // Cinq champs, pas plus : Android en renvoie une vingtaine.
        resolve(
          rows.map((row) => ({
            _id: String(row._id),
            address: row.address ?? "",
            body: row.body ?? "",
            date: Number(row.date) || 0,
            date_sent: Number(row.date_sent) || 0,
          })),
        );
      },
    );
  });
}
