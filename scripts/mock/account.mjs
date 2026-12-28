/** Sécurité et notifications du faux serveur, en mémoire. Mot de passe « faux » et code 000000 : refusés. */
import { userOf } from "./people.mjs";

const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
let twoStep = { enabled: false, method: null };
let preferences = {
  pushEnabled: true,
  types: { ADVICE: true, SCORE_CHANGE: true, ELIGIBILITY: true, EDUCATIONAL: false, SYSTEM: true, WEEKLY_DIGEST: true },
};
const notice = ([type, title, body, hours, link, severity], id) => ({ id, type, title, body, link, severity, createdAt: ago(hours), isRead: hours > 24 });
const SCORE = ["SCORE_CHANGE", "Votre équilibre a changé", "Voyez ce qui l’a fait bouger ce mois-ci.", 5, "/(tabs)/score"];
const LESSON = ["EDUCATIONAL", "Nouvelle leçon disponible", "Épargner même avec un petit revenu.", 28, "/(tabs)/education"];
const WEEK = ["WEEKLY_DIGEST", "Votre résumé de la semaine", "Consultez vos dépenses de la semaine.", 300];
const RISK = ["ADVICE", "Risque de découvert", "Votre solde pourrait passer sous zéro avant la fin du mois.", 1, "/conseils", "HIGH"];

const itemsById = new Map();
/** Pas d'alerte de découvert pour qui a de la marge, rien pour un compte neuf. */
function itemsOf(person) {
  if (!itemsById.has(person.id)) {
    const list = person.waitsForSms ? [] : person.balance > 300000 ? [SCORE, LESSON, WEEK] : [RISK, SCORE, LESSON, WEEK];
    itemsById.set(person.id, list.map((item, i) => notice(item, `n${i}`)));
  }
  return itemsById.get(person.id);
}
export const unreadOf = (person) => itemsOf(person).filter((item) => !item.isRead).length;
export function addNotice(person, { title, body }) {
  const items = itemsOf(person);
  const added = notice(["SYSTEM", title, body, 0, "/(tabs)/analysis"], `n${items.length}`);
  items.unshift(added);
  return added;
}

const ok = [200, { message: "ok" }];
const no = (message) => [400, { message }];
const verify = (method, code) => {
  if (code === "000000") return no("Code invalide ou expiré.");
  twoStep = { enabled: true, method };
  return ok;
};

/** Relier un compte bancaire. Numéro 0000000000 et code 000000 : refusés. */
function bankAccount(person, url, { accountNumber, otp }) {
  if (!person.noBank) return no("Un compte bancaire est déjà relié.");
  if (!/verify/.test(url)) return accountNumber === "0000000000" ? no("Compte introuvable.") : [200, { sentTo: "s•••@example.com" }];
  if (otp === "000000") return no("Code invalide ou expiré.");
  person.noBank = false;
  return [200, { user: userOf(person) }];
}

function security(person, url, body) {
  if (/bank-account/.test(url)) return bankAccount(person, url, body);
  if (/change-password/.test(url)) return body.currentPassword === "faux" ? no("Current password is incorrect") : ok;
  if (/mfa\/status/.test(url)) return [200, twoStep];
  if (/mfa\/enable-email/.test(url)) return ok;
  if (/mfa\/enable/.test(url)) {
    const secret = "JBSWY3DPEHPK3PXP";
    return [200, { secret, uri: `otpauth://totp/Mizan:afi@example.com?secret=${secret}&issuer=Mizan` }];
  }
  if (/mfa\/verify/.test(url)) return verify(/email/.test(url) ? "EMAIL" : "TOTP", body.code);
  if (!/mfa\/disable/.test(url)) return null;
  if (body.password === "faux") return no("Mot de passe invalide");
  twoStep = { enabled: false, method: null };
  return ok;
}

function notifications(person, method, url, body) {
  if (/preferences/.test(url)) {
    if (method === "PATCH") preferences = { ...preferences, ...body, types: { ...preferences.types, ...body.types } };
    return [200, preferences];
  }
  if (/unread/.test(url)) return [200, { count: unreadOf(person) }];
  if (/push/.test(url)) return ok;
  const id = /notifications\/(n\d+)\/read/.exec(url)?.[1];
  if (id || /read-all/.test(url)) {
    for (const item of itemsOf(person)) if (!id || item.id === id) item.isRead = true;
    return ok;
  }
  const items = itemsOf(person);
  return [200, { items, total: items.length, page: 1, limit: 20, totalPages: 1 }];
}

/** Réponse [code, corps], ou null si l'adresse n'est pas pour nous. */
export const accountAnswer = (person, method, url, body) =>
  /\/notifications/.test(url) ? notifications(person, method, url, body) : /\/auth\//.test(url) ? security(person, url, body) : null;
