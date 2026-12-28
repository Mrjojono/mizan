import assert from "node:assert/strict";
import { test } from "node:test";
import { groupByDay, isInAppLink, whenText } from "./group.ts";

const now = new Date(2026, 5, 17, 10, 0); // mercredi 17 juin, 10 h
const at = (day: number, hour: number, minute = 0) => new Date(2026, 5, day, hour, minute).toISOString();
const label = (date: Date) => `le ${date.getDate()}`;

test("les messages se rangent par jour, du plus récent au plus ancien", () => {
  const items = [at(17, 9), at(1, 8), at(16, 23), at(17, 1), at(11, 12)].map((createdAt) => ({ createdAt }));
  assert.deepEqual(
    groupByDay(items, now).map((group) => [group.title, group.items.map((item) => new Date(item.createdAt).getDate())]),
    [["Aujourd’hui", [17, 17]], ["Cette semaine", [16, 11]], ["Plus ancien", [1]]],
  );
  assert.deepEqual(groupByDay([], now), []);
});

test("l'heure se lit simplement", () => {
  const texts = [at(17, 9, 59), at(17, 9, 40), at(17, 7), at(16, 23), at(15, 8), at(1, 8), at(17, 11)];
  assert.deepEqual(texts.map((iso) => whenText(iso, now, label)), [
    "Il y a 1 min", "Il y a 20 min", "Il y a 3 h", "Hier", "Lundi", "le 1", "À l’instant",
  ]);
});

test("un lien vers l'extérieur est refusé", () => {
  assert.deepEqual(["/conseils", "https://x.test", "//x.test", "", undefined].map(isInAppLink), [true, false, false, false, false]);
});
