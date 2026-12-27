/**
 * Faux serveur pour essayer l'app sans le vrai : npm run mock
 * Mot de passe « faux » : erreur. « mfa » : second code demandé. Code 000000 : refusé.
 * Les chiffres d'exemple apparaissent après l'accord sur les SMS.
 */
import { Buffer } from "node:buffer";
import http from "node:http";
import { accountAnswer } from "./mock-account.mjs";
import { learnAnswer } from "./mock-learn.mjs";
import { goalsAnswer, scoreAnswer } from "./mock-score.mjs";
const PORT = Number(process.env.PORT ?? 4545);
let analysed = false;
/** Les mois passés ont chacun leurs montants ; le mois en cours garde ceux de l'accueil. */
const PAST = [[293000, 365000], [531000, 410000], [490000, 380000], [505000, 392000], [495000, 370000]];
function monthOf(url) {
  const query = new URL(url, "http://mock").searchParams;
  const now = new Date();
  const back = now.getFullYear() * 12 + now.getMonth() + 1 - (Number(query.get("year")) * 12 + Number(query.get("month")));
  return query.has("month") && back > 0 ? PAST[back - 1] : null;
}
const user = {
  id: "u1",
  bankCustomerId: "c1",
  name: "Afi Mensah",
  username: "Afi",
  email: "afi@example.com",
  phone: "+228 90 00 00 00",
  createdAt: "2026-01-10T09:00:00Z",
};
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const jwt = () => `${b64({ alg: "none" })}.${b64({ sub: "u1", exp: Math.floor(Date.now() / 1000) + 86400 })}.mock`;
const auth = (u, b) => {
  let d = {};
  try {
    d = JSON.parse(b || "{}");
  } catch {}
  const ok = () => [200, { accessToken: jwt(), refreshToken: "mock", user }],
    no = (m) => [400, { message: m }];
  if (/\/register$/.test(u))
    return d.otp
      ? d.otp === "000000"
        ? no("Code invalide ou expiré.")
        : [200, { step: "link_sent", message: "" }]
      : d.contact
        ? [200, { step: "verify_otp", message: "" }]
        : d.accountNumber === "0000000000"
          ? no("Compte introuvable.")
          : [200, { step: "verify_contact", message: "" }];
  if (/verify-set-password-token/.test(u))
    return /expire/.test(u) ? no("Lien expiré") : [200, { valid: true, accountNumber: "4443185208" }];
  if (/set-password/.test(u) || /login\/mfa/.test(u) || /refresh/.test(u)) return ok();
  if (/\/login/.test(u))
    return d.password === "faux"
      ? no("Identifiants invalides")
      : d.password === "mfa"
        ? [200, { mfaRequired: true, mfaToken: "m" }]
        : ok();
  if (/forgot-password/.test(u))
    return [200, { step: d.newPassword ? "done" : d.otp ? "reset_password" : "verify_otp", message: "" }];
  if (/resend-otp|logout/.test(u)) return [200, { message: "ok" }];
};
http
  .createServer((q, r) => {
    // Les SMS reçus sont jetés sans être lus : seul leur envoi est noté.
    if (/sms/.test(q.url)) {
      analysed = true;
      q.resume();
      r.writeHead(200, { "content-type": "application/json" });
      return r.end("{}");
    }
    let b = "";
    q.on("data", (d) => (b += d));
    q.on("end", () => {
      const u = q.url;

      if (!/ping/.test(u)) console.log(q.method, u);
      let c = 200,
        o = {};
      const a = accountAnswer(q.method, u, b ? JSON.parse(b) : {}) ?? auth(u, b);
      if (a) {
        [c, o] = a;
      } else if (/auth\/me/.test(u)) o = { user };
      if (/savings\/goals/.test(u)) [c, o] = goalsAnswer(q.method, u, b ? JSON.parse(b) : {});
      const learned = learnAnswer(u, b ? JSON.parse(b) : {});
      if (learned) [c, o] = learned;
      if (/analytics/.test(u)) {
        c = 404;
        o = { message: "Aucune analyse" };
        if (analysed) {
          const score = scoreAnswer(u);
          if (score) [c, o] = [200, score];
          const day = (k) => new Date(Date.now() + k * 864e5).toISOString();
          if (/overview/.test(u)) {
            c = 200;
            o = {
              cashFlow: {
                period: {},
                totalCredits: { count: 3, amount: 513000 },
                totalDebits: { count: 9, amount: 390000 },
                netFlow: 123000,
              },
              revenueSources: { source: [{ category: "SALAIRE", amount: 450000, percent: 87.7, count: 1 }, { category: "TRANSFERT", amount: 63000, percent: 12.3, count: 2 }] },
            };
            const month = monthOf(u);
            if (month) Object.assign(o.cashFlow, { totalCredits: { count: 3, amount: month[0] }, totalDebits: { count: 9, amount: month[1] } });
            if (month) for (const s of o.revenueSources.source) s.amount = Math.round((month[0] * s.percent) / 100);
          }
          if (/expenses.categories/.test(u)) {
            c = 200;
            o = {
              totalExpenses: 390000,
              categories: [
                ["LOGEMENT", 154000, 39.5],
                ["ALIMENTATION", 97500, 25],
                ["TRANSPORT", 58500, 15],
                ["SANTÉ", 39000, 10],
                ["LOISIRS", 23400, 6],
                ["AUTRES", 17600, 4.5],
              ].map(([category, amount, percent]) => ({ category, amount, percent, count: 3 })),
            };
          }
          if (/expenses.recurring/.test(u)) {
            c = 200;
            o = {
              totalRecurringAmount: 117500,
              totalRecurringCount: 5,
              recurringExpenses: [
                ["Assurance auto", 15000, 9, "TRANSPORT"],
                ["Loyer", 80000, 5, "LOGEMENT"],
                ["Salle de sport", 10000, 5, "LOISIRS"],
                ["Netflix", 7500, 14, "LOISIRS"],
                ["Spotify", 5000, 19, "LOISIRS"],
              ].map(([description, averageAmount, d, category]) => ({
                description,
                averageAmount,
                frequency: "MONTHLY",
                occurrences: 6,
                nextExpectedDate: day(d),
                category,
              })),
            };
          }
          if (/expenses.variable/.test(u)) {
            c = 200;
            o = { variableExpenses: 272500, variableTransactions: [["Marché", 32000, -3], ["Pharmacie", 39000, -6], ["Carburant", 24000, -9]].map(([description, amount, k]) => ({ description, amount, date: day(k) })) };
          }
          if (/balance.average/.test(u)) {
            c = 200;
            o = {
              month: "",
              averageBalance: 120000,
              dailyBalances: [
                { date: day(-1), balance: 129000 },
                { date: day(0), balance: 98000 },
              ],
            };
          }
        }
      }
      r.writeHead(c, { "content-type": "application/json" });
      r.end(JSON.stringify(o));
    });
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Faux serveur prêt sur ${PORT}`));
