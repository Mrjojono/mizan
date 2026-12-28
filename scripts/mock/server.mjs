/**
 * Faux serveur pour essayer l'app sans le vrai : npm run mock
 * L'adresse de connexion choisit l'exemple, voir people.mjs : afi@, koffi@, awa@, libre@, vide@, panne@, lent@, expire@…
 */
import http from "node:http";
import { accountAnswer } from "./account.mjs";
import { learnAnswer } from "./learn.mjs";
import { startLive } from "./live.mjs";
import { moneyAnswer } from "./money.mjs";
import { goalsAnswer, scoreAnswer } from "./score.mjs";
import { isExpired, personFrom, sessionAnswer } from "./session.mjs";

const PORT = Number(process.env.PORT ?? 4545);
const NOTHING = [404, { message: "Aucune analyse" }];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function analyticsAnswer(person, url) {
  if (person.broken) return [500, { message: "Panne simulée" }];
  if (!person.ready) return NOTHING;
  const answer = scoreAnswer(person, url) ?? moneyAnswer(person, url);
  return answer ? [200, answer] : NOTHING;
}

/** Sans jeton, seules la connexion et l'inscription répondent, comme sur le vrai serveur. */
const needsToken = (url) => !/ping|\/auth\/(?!me|mfa|change-password|bank-account)/.test(url);

function answer(person, method, url, body) {
  if (/ping/.test(url)) return [200, {}];
  if (/savings\/goals/.test(url)) return goalsAnswer(person, method, url, body);
  if (/analytics/.test(url)) return analyticsAnswer(person, url);
  return accountAnswer(person, method, url, body) ?? sessionAnswer(url, body, person) ?? learnAnswer(url, body) ?? [200, {}];
}

function parse(text) {
  try {
    return JSON.parse(text || "{}");
  } catch {
    return {};
  }
}

const server = http.createServer(async (request, response) => {
  const { method, url } = request;
  const send = (code, body) => {
    response.writeHead(code, { "content-type": "application/json" });
    response.end(JSON.stringify(body));
  };
  const person = personFrom(request.headers.authorization);
  if (needsToken(url) && (!request.headers.authorization || isExpired(person))) {
    request.resume();
    return send(401, { message: "Session absente" });
  }
  // Les SMS reçus sont jetés sans être lus : seul leur envoi est noté.
  if (/sms/.test(url)) {
    person.ready = true;
    request.resume();
    return send(200, {});
  }
  let text = "";
  for await (const chunk of request) text += chunk;
  if (!/ping/.test(url)) console.log(person.id, method, url);
  if (person.delay && !/ping/.test(url)) await wait(person.delay);
  send(...answer(person, method, url, parse(text)));
});

startLive(server);
server.listen(PORT, "127.0.0.1", () => console.log(`Faux serveur prêt sur ${PORT}`));
