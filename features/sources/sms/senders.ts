import { SMS_SENDERS } from "../../../config/sms-senders.ts";

/** D'où viennent les messages d'argent. Les noms sont dans config/sms-senders.ts. */
export type SmsSource = keyof typeof SMS_SENDERS;
export const SMS_SOURCES: readonly SmsSource[] = ["bank", "mobileMoney"];

const normalize = (sender: string) => sender.toLowerCase().replace(/[^a-z0-9]/g, "");
const isShortCode = (name: string) => /^\d{3,6}$/.test(name);

/** Trop court, un nom lirait tous les SMS. Trop de chiffres, c'est le numéro d'une personne. */
const isUsable = (name: string) => isShortCode(name) || (name.length >= 3 && /[a-z]/.test(name));

/** Noms prêts à comparer, sans ceux qui seraient dangereux. */
export const cleanSenders = (names: readonly string[]) => [...new Set(names.map(normalize).filter(isUsable))];

const SENDERS: Record<SmsSource, readonly string[]> = {
  bank: cleanSenders(SMS_SENDERS.bank),
  mobileMoney: cleanSenders(SMS_SENDERS.mobileMoney),
};
export const sendersOf = (source: SmsSource) => SENDERS[source];

/** Nom exact, ou suivi du pays : « ORABANK CI ». Un numéro de téléphone ne passe jamais. */
export function sourceOf(sender: string): SmsSource | null {
  const name = normalize(sender);
  const match = (known: string) =>
    name === known || (!isShortCode(known) && name.startsWith(known) && /^[a-z]{2}$/.test(name.slice(known.length)));
  return SMS_SOURCES.find((source) => SENDERS[source].some(match)) ?? null;
}

const ADDRESS = "replace(replace(replace(replace(lower(address), ' ', ''), '-', ''), '_', ''), '.', '')";

/** Condition SQL lue par Android : les autres messages n'entrent pas dans l'app. */
export function senderCondition(source: SmsSource, since: (sender: string) => number) {
  const each = SENDERS[source].map((known) => {
    const who = isShortCode(known) ? `${ADDRESS} = '${known}'` : `${ADDRESS} LIKE '${known}%'`;
    return `(${who} AND date > ${Math.floor(since(known))})`;
  });
  // Liste vide : on ne lit rien.
  return each.length > 0 ? `(${each.join(" OR ")})` : "0";
}
