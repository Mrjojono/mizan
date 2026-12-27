import assert from "node:assert/strict";
import { test } from "node:test";
import { ORDERS, TRUTHS } from "./pool.ts";
import { buildQuestions, dayNumber, guessWins, heavierSide, orderWins, type ChallengeData } from "./questions.ts";

const data: ChallengeData = {
  categories: [
    { category: "LOGEMENT", amount: 154_000 },
    { category: "ALIMENTATION", amount: 97_500 },
    { category: "TRANSPORT", amount: 58_500 },
    { category: "SANTÉ", amount: 39_000 },
    { category: "AUTRES", amount: 41_000 },
  ],
  charges: [
    { name: "Loyer", category: "LOGEMENT", amount: 80_000, frequency: "MONTHLY" },
    { name: "Netflix", category: "LOISIRS", amount: 7_500, frequency: "MONTHLY" },
    { name: "Assurance", category: "TRANSPORT", amount: 100_000, frequency: "YEARLY" },
  ],
  income: 513_000,
};
const none: ChallengeData = { categories: [], charges: [], income: 0 };
const days = Array.from({ length: 60 }, (_, i) => 20_000 + i);

test("quatre questions différentes chaque jour, les mêmes si on rejoue", () => {
  for (const day of days) {
    const questions = buildQuestions(data, day);
    assert.deepEqual(questions.map((q) => q.kind), ["guess", "duel", "order", "truth"]);
    assert.deepEqual(questions, buildQuestions(data, day));
  }
});

test("la réponse des billets suit les vrais montants, et « Autres » n'est jamais demandé", () => {
  const seen = new Map(days.map((day) => buildQuestions(data, day)[0]).map((q) => [q.id, q.kind === "guess" ? q.answer : -1]));
  assert.deepEqual([...seen].sort(), [["guess-ALIMENTATION", 3], ["guess-LOGEMENT", 4], ["guess-TRANSPORT", 2]]);
});

test("le duel compare des coûts annuels, jamais égaux ni évidents", () => {
  for (const day of days) {
    const question = buildQuestions(data, day)[1];
    assert.equal(question.kind, "duel");
    if (question.kind !== "duel") continue;
    assert.deepEqual(question.sides.map((side) => side.amount).sort((a, b) => a - b), [90_000, 100_000]);
    assert.equal(question.sides[heavierSide(question.sides)].name, "Assurance");
  }
});

test("sans chiffres, trois questions différentes et aucune personnelle", () => {
  for (const day of days) {
    const questions = buildQuestions(none, day);
    assert.equal(new Set(questions.map((q) => q.id)).size, 3);
    assert.ok(questions.every((q) => q.kind === "order" || q.kind === "truth"));
  }
});

test("l'ordre affiché n'est jamais la réponse", () => {
  for (const day of days) {
    const question = buildQuestions(data, day)[2];
    if (question.kind === "order") assert.equal(orderWins(question.shown), false);
  }
  assert.equal(orderWins([0, 1, 2]), true);
  assert.equal(orderWins([0, 1]), false);
});

test("un billet d'écart gagne, deux non", () => {
  assert.deepEqual([3, 4, 5, 6].map((given) => guessWins(4, given)), [true, true, true, false]);
});

test("les calculs annoncés sont justes", () => {
  assert.equal(52 * 5_000, 260_000);
  assert.equal(365 * 1_500, 547_500);
  assert.equal(new Set([...ORDERS, ...TRUTHS].map((item) => item.id)).size, ORDERS.length + TRUTHS.length);
  assert.equal(dayNumber(new Date(2026, 11, 28)) - dayNumber(new Date(2026, 11, 27)), 1);
});
