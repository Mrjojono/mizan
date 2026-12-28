import assert from "node:assert/strict";
import { test } from "node:test";
import { canSend, isSecurityCode, mentionsAmount } from "./filter.ts";
import { SMS_SENDERS } from "../../../config/sms-senders.ts";
import { cleanSenders, senderCondition, sourceOf } from "./senders.ts";

const sms = (address: string, body: string) => ({ _id: "1", address, body, date: 0, date_sent: 0 });

test("reconnaît la banque et le mobile money, avec ou sans pays", () => {
  for (const name of ["ORABANK", "Orabank CI", "ORABANK-TG"]) assert.equal(sourceOf(name), "bank", name);
  for (const name of ["OrangeMoney", "Orange Money", "MobileMoney", "T-Money", "Wave", "FLOOZ", "MoMo"])
    assert.equal(sourceOf(name), "mobileMoney", name);
});

test("refuse les numéros et les autres expéditeurs", () => {
  for (const name of ["+22890000000", "90000000", "Maman", "Orange", "WaveSport", "Orabankpromo", "", "Netflix"])
    assert.equal(sourceOf(name), null, name);
});

test("garde les opérations", () => {
  const bodies = [
    "Débit de 31 000 FCFA le 26/06 SUPERMARCHE. Solde : 82 450 FCFA",
    "Votre compte 4443XXXX08 a été crédité de 513.000 XOF.",
    "Vous avez envoyé 5000F à KOFFI. Ref 1234567890. Nouveau solde: 12000F",
    "Paiement de 2 500 FCFA. Code marchand 445566. Ne communiquez jamais votre code secret.",
    "Retrait XOF 20,000 effectué. ID transaction: 88213344",
  ];
  for (const body of bodies) assert.ok(mentionsAmount(body) && !isSecurityCode(body), body);
});

test("écarte les codes, même avec un montant", () => {
  const bodies = [
    "Votre code de validation est 482913",
    "482913 est votre code Orabank",
    "Code OTP 9921 pour payer 15 000 FCFA",
    "Pour confirmer le paiement de 5 000 FCFA, code de confirmation : 772134",
    "Votre code est 4821. Il expire dans 5 minutes. Montant 10 000 F",
    "Mot de passe provisoire : 20261227",
    "Your verification code is 123456 for XOF 5000",
    "PIN: 4821 pour 3000 F",
  ];
  for (const body of bodies) assert.ok(isSecurityCode(body), body);
});

test("n'envoie ni conversation, ni message sans montant, ni source coupée", () => {
  assert.equal(canSend(sms("+22890000000", "Je t'envoie 5000 FCFA demain"), "mobileMoney"), false);
  assert.equal(canSend(sms("ORABANK", "Votre agence sera fermée lundi."), "bank"), false);
  assert.equal(canSend(sms("Wave", "Vous avez reçu 5000F"), "bank"), false);
  assert.equal(canSend(sms("Wave", "Vous avez reçu 5000F"), "mobileMoney"), true);
});

test("config/sms-senders.ts : chaque nom peut être utilisé", () => {
  for (const [source, names] of Object.entries(SMS_SENDERS))
    for (const name of names) {
      assert.equal(cleanSenders([name]).length, 1, `« ${name} » est trop court, ou c'est un numéro de téléphone`);
      assert.equal(sourceOf(name), source, `« ${name} » est rangé dans deux listes`);
    }
});

test("un nom vide ou un numéro de personne ne fait jamais lire d'autres SMS", () => {
  assert.deepEqual(cleanSenders(["", " - ", "OK", "+228 90 00 00 00", "36111", "T-Money", "tmoney"]), ["36111", "tmoney"]);
});

test("chaque expéditeur reprend à sa propre date", () => {
  const sql = senderCondition("mobileMoney", (name) => (name === "wave" ? 500 : 100));
  assert.match(sql, /LIKE 'wave%' AND date > 500\)/);
  assert.match(sql, /LIKE 'flooz%' AND date > 100\)/);
});
