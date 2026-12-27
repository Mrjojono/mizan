import assert from "node:assert/strict";
import { test } from "node:test";
import { changeSince, partsOf, pointsOf, pointsText, summaryOf, tiltFromScore } from "./score.ts";

const said = (level: string) => ({ level, label: "", message: "", priorities: [] });
const data = {
  components: {
    C1_expenses: { score: 5, weight: 0.25, contribution: 1.25 },
    C2_debt: { score: 65, weight: 0.25, contribution: 16.25 },
    C3_savings: { score: 8, weight: 0.25, contribution: 2 },
    C4_stability: { score: 36, weight: 0.25, contribution: 9 },
  },
  interpretations: {
    C1_expenses: said("CRITIQUE"), C2_debt: said("BON"), C3_savings: said("CRITIQUE"), C4_stability: said("FAIBLE"),
  },
} as unknown as Parameters<typeof partsOf>[0];

test("les points se lisent sur 25, que le poids soit 0,25 ou 25", () => {
  assert.deepEqual(pointsOf({ score: 65, weight: 0.25, contribution: 0 }), pointsOf({ score: 65, weight: 25, contribution: 0 }));
  assert.equal(pointsText(pointsOf(data.components.C2_debt)), "16,3\u00A0points sur\u00A025");
  assert.equal(pointsText(pointsOf(data.components.C1_expenses)), "1,3\u00A0point sur\u00A025");
});

test("le plus fragile vient en dernier et donne la phrase", () => {
  const parts = partsOf(data);
  assert.deepEqual(parts.map((p) => p.id), ["C2_debt", "C4_stability", "C3_savings", "C1_expenses"]);
  assert.equal(summaryOf(parts), "Vos dépenses tirent votre score vers le bas.");
});

test("la balance est droite à 50 et ne dépasse jamais 9 degrés", () => {
  assert.equal(tiltFromScore(50), 0);
  assert.equal(tiltFromScore(0), 9);
  assert.equal(tiltFromScore(140), -9);
});

test("compare avec le plus vieux mois connu", () => {
  const history = [{ month: "2026-07", score: 38, label: "" }, { month: "2026-12", score: 29, label: "" }];
  assert.equal(changeSince(history, 29), "9 de moins qu’en\u00A0juillet");
  assert.equal(changeSince(history, 38), "Comme en\u00A0juillet");
  assert.equal(changeSince([], 29), null);
});
