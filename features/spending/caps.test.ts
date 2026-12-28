import assert from "node:assert/strict";
import { test } from "node:test";
import { capEffect, capState, suggestedCaps } from "./caps.ts";

const text = (value: string) => value.replace(/\u00A0/g, " ");

test("on prévient à 80 % du plafond, pas avant", () => {
  assert.equal(capState(79000, 100000).alert, false);
  assert.equal(capState(80000, 100000).alert, true);
});

test("la phrase dit ce qui reste, puis de combien on dépasse", () => {
  assert.equal(text(capState(60000, 85000).text), "Il reste 25 000 F sur 85 000 F");
  assert.equal(capState(85000, 85000).text, "Plafond atteint");
  assert.equal(text(capState(97500, 85000).text), "12 500 F au-dessus du plafond");
});

test("les plafonds proposés sont ronds, plus bas que d’habitude et sans doublon", () => {
  assert.deepEqual(suggestedCaps(103500), [93000, 83000, 72000]);
  assert.deepEqual(suggestedCaps(1200), [1000]);
  assert.deepEqual(suggestedCaps(0), []);
});

test("l’effet du plafond est dit par semaine quand il compte", () => {
  assert.equal(text(capEffect(97500, 85000)), "12 500 F de moins que d’habitude, soit environ 3 000 F par semaine.");
  assert.equal(text(capEffect(10000, 9000)), "1 000 F de moins que d’habitude.");
  assert.match(capEffect(50000, 60000), /autant ou plus/);
});
