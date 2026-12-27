import { sendSms } from "../api";
import { getSources, updateSms } from "../sourcesStore";
import { canSend } from "./filter";
import { hasSmsPermission, readSms } from "./reader";
import { sendersOf, SMS_SOURCES, type SmsSource } from "./senders";

const CHUNK = 100;
const SIX_MONTHS = 183 * 24 * 3600 * 1000;

/** Les messages partent dans l'ordre des dates : tous les expéditeurs en sont au moins là. */
function reachedBy(source: SmsSource, date: number) {
  const { until } = getSources().sms[source];
  return Object.fromEntries(sendersOf(source).map((sender) => [sender, Math.max(until[sender] ?? 0, date)]));
}

async function syncSource(source: SmsSource) {
  const { until } = getSources().sms[source];
  const start = Date.now() - SIX_MONTHS;
  // Un nom ajouté dans config/sms-senders.ts repart de six mois, les autres reprennent où ils en étaient.
  const messages = (await readSms(source, (sender) => until[sender] ?? start)).filter((message) => canSend(message, source));

  for (let i = 0; i < messages.length; i += CHUNK) {
    // La personne a pu couper cette source pendant l'envoi.
    if (!getSources().sms[source].on) return;
    const chunk = messages.slice(i, i + CHUNK);
    await sendSms(chunk);
    // Noté après chaque envoi réussi : une coupure reprend là où elle s'est arrêtée.
    const last = chunk[chunk.length - 1].date;
    updateSms(source, { until: reachedBy(source, last), sent: getSources().sms[source].sent + chunk.length });
  }
}

async function syncAll() {
  if (!(await hasSmsPermission())) return;
  for (const source of SMS_SOURCES) {
    if (getSources().sms[source].on) await syncSource(source);
  }
}

let running: Promise<void> | null = null;

/** Envoie les nouveaux messages des sources acceptées. Ne demande jamais l'autorisation. */
export function syncSms() {
  running ??= syncAll().finally(() => {
    running = null;
  });
  return running;
}

export const countSent = () => SMS_SOURCES.reduce((sum, source) => sum + getSources().sms[source].sent, 0);
