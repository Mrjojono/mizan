/** Sécurité et notifications du faux serveur, en mémoire. Mot de passe « faux » et code 000000 : refusés. */
const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
let twoStep = { enabled: false, method: null };
let preferences = {
  pushEnabled: true,
  types: { ADVICE: true, SCORE_CHANGE: true, ELIGIBILITY: true, EDUCATIONAL: false, SYSTEM: true, WEEKLY_DIGEST: true },
};
let items = [
  ["ADVICE", "Risque de découvert", "Votre solde pourrait passer sous zéro avant la fin du mois.", 1, "/conseils", "HIGH"],
  ["SCORE_CHANGE", "Votre équilibre a changé", "Votre score est de 29 sur 100 ce mois-ci.", 5, "/(tabs)/score"],
  ["EDUCATIONAL", "Nouvelle leçon disponible", "Épargner même avec un petit revenu.", 28, "/(tabs)/education"],
  ["WEEKLY_DIGEST", "Votre résumé de la semaine", "Consultez vos dépenses de la semaine.", 300],
].map(([type, title, body, hours, link, severity], i) => ({ id: `n${i}`, type, title, body, link, severity, createdAt: ago(hours), isRead: i > 1 }));

const ok = [200, { message: "ok" }];
const no = (message) => [400, { message }];
const verify = (method, code) => {
  if (code === "000000") return no("Code invalide ou expiré.");
  twoStep = { enabled: true, method };
  return ok;
};

function security(url, body) {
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

function notifications(method, url, body) {
  if (/preferences/.test(url)) {
    if (method === "PATCH") preferences = { ...preferences, ...body, types: { ...preferences.types, ...body.types } };
    return [200, preferences];
  }
  if (/unread/.test(url)) return [200, { count: items.filter((item) => !item.isRead).length }];
  if (/push/.test(url)) return ok;
  const id = /notifications\/(n\d+)\/read/.exec(url)?.[1];
  if (id || /read-all/.test(url)) {
    items = items.map((item) => (!id || item.id === id ? { ...item, isRead: true } : item));
    return ok;
  }
  return [200, { items, total: items.length, page: 1, limit: 20, totalPages: 1 }];
}

/** Réponse [code, corps], ou null si l'adresse n'est pas pour nous. */
export const accountAnswer = (method, url, body) =>
  /\/notifications/.test(url) ? notifications(method, url, body) : /\/auth\//.test(url) ? security(url, body) : null;
