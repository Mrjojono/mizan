import assert from "node:assert/strict";
import { test } from "node:test";
import { alertOf, forecastTitle } from "./alert.ts";
import { forecast } from "./forecast.ts";

const rent = [{ label: "Loyer", category: "LOGEMENT", amount: 60000, date: new Date(2027, 0, 1) }];
const plain = (text: string | null) => text?.replace(/\u00A0/g, " ");

test("prévient du premier manque", () => {
  assert.equal(plain(alertOf(50000, forecast(50000, rent))), "Il manquera 10 000 F le 1er janvier");
});

test("à découvert, ne dit jamais que les prélèvements passent", () => {
  assert.equal(plain(alertOf(-31000, forecast(-31000, rent))), "Déjà à découvert, et 60 000 F vont encore partir");
  assert.equal(plain(forecastTitle(-31000, [])), "Vous êtes à découvert de 31 000 F");
});

test("se tait quand tout passe", () => {
  assert.equal(alertOf(90000, forecast(90000, rent)), null);
  assert.equal(forecastTitle(90000, forecast(90000, rent)), "Vos prochains prélèvements passent");
  assert.equal(forecastTitle(null, []), "Votre solde n’est pas encore connu");
});
