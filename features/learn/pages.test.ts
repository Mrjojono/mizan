import assert from "node:assert/strict";
import { test } from "node:test";
import { nextLesson, toPages, topicOf } from "./pages.ts";

test("un titre ouvre une page, une question a la sienne", () => {
  const pages = toPages({
    content: "",
    contentBlocks: [
      { type: "header", text: "Un" },
      { type: "text", text: "Du **gras** et un [lien](https://exemple.test)." },
      { type: "miniQuiz", question: "Q ?", choices: ["a", "b"], correctIndex: 1 },
      { type: "text", text: "Suite" },
      { type: "divider" },
      { type: "callout", text: "À retenir" },
    ],
  });
  assert.deepEqual(pages.map((page) => page.kind), ["read", "ask", "read", "read"]);
  assert.deepEqual(pages[0], { kind: "read", title: "Un", parts: [{ kind: "text", text: "Du gras et un lien." }] });
});

test("une question sans bonne réponse connue n'est pas montrée", () => {
  const contentBlocks = [{ type: "miniQuiz" as const, question: "Q ?", choices: ["a"], correctIndex: 4 }];
  assert.deepEqual(toPages({ content: "", contentBlocks }), []);
});

test("un long texte est coupé en plusieurs pages", () => {
  const contentBlocks = Array.from({ length: 7 }, (_, i) => ({ type: "text" as const, text: `${i}` }));
  assert.deepEqual(toPages({ content: "", contentBlocks }).map((page) => (page.kind === "read" ? page.parts.length : 0)), [3, 3, 1]);
});

test("sans blocs, le texte du serveur devient des pages", () => {
  const pages = toPages({
    content: "# Titre\nPremière ligne\nsuite.\n\n- un\n- *deux*\n\n> Retenez\n\n---\n\n## Fin\n\n1. a\n2. b",
    contentBlocks: null,
  });
  assert.deepEqual(pages, [
    {
      kind: "read",
      title: "Titre",
      parts: [
        { kind: "text", text: "Première ligne suite." },
        { kind: "list", intro: "", items: ["un", "deux"], ordered: false },
        { kind: "key", text: "Retenez" },
      ],
    },
    { kind: "read", title: "Fin", parts: [{ kind: "list", intro: "", items: ["a", "b"], ordered: true }] },
  ]);
});

test("la prochaine leçon suit l'ordre du parcours, et le sujet vient du titre", () => {
  const lesson = (id: string, order: number, completed: boolean) => ({ id, order, progress: { completed } }) as never;
  assert.equal(nextLesson([lesson("c", 3, false), lesson("b", 2, false), lesson("a", 1, true)])?.id, "b");
  assert.equal(nextLesson([lesson("a", 1, true)]), null);
  assert.deepEqual(["Épargne Malin", "Crédit Responsable", "Budget Débutant", "Fraudes"].map((title) => topicOf({ title })), [
    "savings",
    "credit",
    "budget",
    "other",
  ]);
});
