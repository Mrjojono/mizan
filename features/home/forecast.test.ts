import assert from "node:assert/strict";
import { test } from "node:test";
import { firstShortfall, forecast, upcomingCharges } from "./forecast.ts";

const today = new Date(2026, 5, 28, 15, 0);
const charge = (description: string, averageAmount: number, day: Date) => ({
  description,
  category: "SERVICES",
  averageAmount,
  nextExpectedDate: day.toISOString(),
});
const items = [
  charge("Assurance", 15000, new Date(2026, 6, 5)),
  charge("Loyer", 90000, new Date(2026, 6, 1)),
  charge("Passé", 4000, new Date(2026, 5, 20)),
  charge("Trop loin", 4000, new Date(2026, 7, 20)),
];

test("garde les prélèvements à venir, dans l'ordre", () => {
  assert.deepEqual(upcomingCharges(items, today, 14).map((c) => c.label), ["Loyer", "Assurance"]);
});

test("trouve le premier jour où il manque de l'argent", () => {
  const short = firstShortfall(98000, forecast(98000, upcomingCharges(items, today, 14)));
  assert.equal(short?.label, "Assurance");
  assert.equal(short?.balance, -7000);
});

test("ne dit rien quand tout passe ou que le solde est déjà négatif", () => {
  const charges = upcomingCharges(items, today, 14);
  assert.equal(firstShortfall(200000, forecast(200000, charges)), null);
  assert.equal(firstShortfall(-10, forecast(-10, charges)), null);
});

test("une date illisible est ignorée", () => {
  assert.equal(upcomingCharges([{ ...items[0], nextExpectedDate: "bientôt" }], today, 14).length, 0);
});
