import assert from "node:assert/strict";
import { test } from "node:test";
import { nearestDay, trendOf } from "./trend.ts";

const days = (...balances: number[]) => balances.map((balance) => ({ date: "", balance }));

test("garde zéro dans l'échelle : le plus haut en haut, zéro en bas", () => {
  const { points, zero } = trendOf(days(100, 50), 110, 60, 5);
  assert.deepEqual(points, [{ x: 5, y: 5 }, { x: 105, y: 30 }]);
  assert.equal(zero, null);
});

test("montre la ligne de zéro quand le solde passe dessous", () => {
  assert.equal(trendOf(days(100, -100), 110, 60, 5).zero, 30);
});

test("un solde nul tout le mois ne casse rien", () => {
  assert.ok(trendOf(days(0, 0, 0), 110, 60, 5).points.every(({ y }) => Number.isFinite(y)));
});

test("trouve le jour sous le doigt, même au-delà des bords", () => {
  assert.equal(nearestDay(55, 110, 5, 11), 5);
  assert.equal(nearestDay(-40, 110, 5, 11), 0);
  assert.equal(nearestDay(400, 110, 5, 11), 10);
});
