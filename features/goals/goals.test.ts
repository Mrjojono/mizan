import assert from "node:assert/strict";
import { test } from "node:test";
import { addMonths, lastDayOf, monthsBetween } from "../../lib/dates.ts";
import { isLate, isReached, monthlyFor, percentOf, readyOn, suggestedDeposits, toGoal } from "./goals.ts";

const now = { year: 2026, month: 12 };
const raw = (patch: object) => ({
  id: "1", title: "Voyage", targetAmount: 180_000, currentAmount: 0, createdAt: "", updatedAt: "", ...patch,
});

test("les mois passent bien d'une année à l'autre", () => {
  assert.deepEqual(addMonths(now, 1), { year: 2027, month: 1 });
  assert.deepEqual(addMonths(now, -12), { year: 2025, month: 12 });
  assert.equal(monthsBetween(now, { year: 2027, month: 9 }), 9);
  assert.equal(lastDayOf({ year: 2028, month: 2 }), "2028-02-29");
});

test("le rythme couvre toujours ce qui reste", () => {
  assert.equal(monthlyFor(180_000, now, { year: 2027, month: 9 }), 20_000);
  assert.equal(monthlyFor(100_000, now, { year: 2027, month: 3 }), 33_500);
  assert.equal(monthlyFor(50_000, now, now), 50_000);
  assert.equal(monthlyFor(0, now, now), 0);
});

test("la date fixe le rythme, sinon c'est l'apport noté", () => {
  assert.equal(toGoal(raw({ deadline: "2027-09-30", monthlyContribution: 1 }), now).monthly, 20_000);
  const free = toGoal(raw({ monthlyContribution: 50_000 }), now);
  assert.deepEqual(readyOn(free, now), { year: 2027, month: 4 });
  assert.equal(readyOn(toGoal(raw({}), now), now), null);
});

test("100 % seulement quand c'est fini", () => {
  const almost = toGoal(raw({ currentAmount: 179_900 }), now);
  assert.equal(percentOf(almost), 99);
  assert.equal(isReached(almost), false);
  const done = toGoal(raw({ currentAmount: 200_000, deadline: "2026-01-31" }), now);
  assert.equal(percentOf(done), 100);
  assert.equal(isLate(done, now), false);
  assert.equal(isLate(toGoal(raw({ deadline: "2026-11-30" }), now), now), true);
});

test("les versements proposés ne dépassent jamais ce qui manque", () => {
  assert.deepEqual(suggestedDeposits(toGoal(raw({ deadline: "2027-09-30" }), now)), [10_000, 20_000, 180_000]);
  assert.deepEqual(suggestedDeposits(toGoal(raw({ currentAmount: 175_000, monthlyContribution: 20_000 }), now)), [5_000]);
});
