/** Connexion et inscription du faux serveur. Mot de passe « faux » : refusé. « mfa » : second code demandé. Code 000000 : refusé. */
import { Buffer } from "node:buffer";
import { personOf, userOf } from "./people.mjs";

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const jwt = (id) => `${b64({ alg: "none" })}.${b64({ sub: id, exp: Math.floor(Date.now() / 1000) + 86400 })}.mock`;
const no = (message) => [400, { message }];
function opened(person) {
  person.openedAt = Date.now();
  return [200, { accessToken: jwt(person.id), refreshToken: person.id, user: userOf(person) }];
}
export const isExpired = ({ expiresAfter, openedAt = 0 }) => !!expiresAfter && Date.now() - openedAt > expiresAfter;

/** La personne connectée, lue dans le jeton. */
export function personFrom(authorization = "") {
  try {
    return personOf(JSON.parse(Buffer.from(authorization.split(".")[1], "base64url")).sub);
  } catch {
    return personOf();
  }
}

/** Qui finit de s'inscrire : le lien reçu par email ouvre son compte. */
let newcomer = personOf();

function register({ otp, contact, accountNumber }) {
  if (!accountNumber && !contact) return no("Il manque une adresse email.");
  newcomer = personOf(accountNumber ? "afi" : "libre");
  if (otp) return otp === "000000" ? no("Code invalide ou expiré.") : [200, { step: "link_sent", message: "" }];
  if (contact) return [200, { step: "verify_otp", message: "" }];
  return accountNumber === "0000000000" ? no("Compte introuvable.") : [200, { step: "verify_contact", message: "" }];
}

function login({ contact, password }) {
  if (password === "faux") return no("Identifiants invalides");
  const person = personOf(contact);
  return password === "mfa" ? [200, { mfaRequired: true, mfaToken: person.id }] : opened(person);
}

/** Réponse [code, corps], ou undefined si l'adresse n'est pas pour nous. */
export function sessionAnswer(url, body, person) {
  if (/auth\/me/.test(url)) return [200, { user: userOf(person) }];
  if (/\/register$/.test(url)) return register(body);
  if (/verify-set-password-token/.test(url)) return /expire/.test(url) ? no("Lien expiré") : [200, { valid: true }];
  if (/set-password/.test(url)) return opened(newcomer);
  if (/login\/mfa/.test(url)) return body.code === "000000" ? no("Code invalide ou expiré.") : opened(personOf(body.mfaToken));
  if (/refresh/.test(url)) return isExpired(personOf(body.refreshToken)) ? [401, { message: "Session finie" }] : opened(personOf(body.refreshToken));
  if (/\/login/.test(url)) return login(body);
  if (/forgot-password/.test(url)) return [200, { step: body.newPassword ? "done" : body.otp ? "reset_password" : "verify_otp", message: "" }];
  if (/resend-otp|logout/.test(url)) return [200, { message: "ok" }];
}
