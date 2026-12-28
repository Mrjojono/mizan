import { sourceOf, type SmsSource } from "./senders.ts";

export type SmsMessage = { _id: string; address: string; body: string; date: number; date_sent: number };

const AMOUNT = /\d[\d\s.,]*\s*(f\s?cfa|fcfa|cfa|xof|f\b)|(fcfa|cfa|xof)\s*:?\s*\d/i;

/** Mots qui n'existent que dans un message de code. */
const CODE_ONLY = /\botp\b|usage unique|one[- ]time|expire dans|valable (pendant )?\d+\s*(min|h|sec)/i;
/** « code de validation : 482913 », « votre code est 4829 », « mot de passe 123456 ». */
const CODE_THEN_DIGITS =
  /(code (de |d['’])?(s[ée]curit[ée]|validation|confirmation|v[ée]rification|activation|connexion|acc[èe]s|autorisation|secret|pin)|votre code|your code|verification code|\bpin\b|mot de passe|password)[^.\n]{0,40}?\b\d{4,8}\b/i;
/** « 482913 est votre code », « 482913 is your code ». */
const DIGITS_THEN_CODE = /\b\d{4,8}\b\s*(est (votre|le) (code|mot de passe)|is your)/i;

export const isSecurityCode = (body: string) =>
  CODE_ONLY.test(body) || CODE_THEN_DIGITS.test(body) || DIGITS_THEN_CODE.test(body);

export const mentionsAmount = (body: string) => AMOUNT.test(body);

/** Dernier contrôle avant l'envoi. En cas de doute, le message reste dans le téléphone. */
export const canSend = (message: SmsMessage, source: SmsSource) =>
  sourceOf(message.address) === source && mentionsAmount(message.body) && !isSecurityCode(message.body);
