import assert from "node:assert/strict";
import { test } from "node:test";
import { heights, shortOfUsual, type MonthFlow } from "./months.ts";

const flows = (...incomes: number[]): MonthFlow[] =>
  incomes.map((moneyIn, i) => ({ month: { year: 2026, month: i + 1 }, moneyIn, moneyOut: 300 }));

test("les barres partagent la même échelle, même sans aucun chiffre", () => {
  assert.deepEqual(heights(flows(600, 150)), [{ moneyIn: 1, moneyOut: 0.5 }, { moneyIn: 0.25, moneyOut: 0.5 }]);
  assert.deepEqual(heights([{ month: { year: 2026, month: 1 }, moneyIn: 0, moneyOut: 0 }]), [{ moneyIn: 0, moneyOut: 0 }]);
});

test("un mois creux est repéré, un petit écart non", () => {
  const list = flows(500, 500, 250, 400, 500);
  assert.equal(shortOfUsual(list, 2), 1400 / 3 - 250);
  assert.equal(shortOfUsual(list, 3), null);
});

test("le mois en cours n'est pas jugé, ni un mois sans rien pour comparer", () => {
  assert.equal(shortOfUsual(flows(500, 500, 500, 10), 3), null);
  assert.equal(shortOfUsual(flows(500, 100, 500), 1), null);
});
