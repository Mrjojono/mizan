import type { ContentBlock, LessonDetail, PathSummary, LessonWithProgress } from "../../types/education.ts";

export type Part =
  | { kind: "text"; text: string }
  | { kind: "key"; text: string }
  | { kind: "list"; intro: string; items: string[]; ordered: boolean }
  | { kind: "image"; url: string; caption: string };

export type Page =
  | { kind: "read"; title: string | null; parts: Part[] }
  | { kind: "ask"; question: string; choices: string[]; correct: number; explanation: string };

/** Au-delà, on ouvre une nouvelle page : on lit sans défiler. */
const PARTS_PER_PAGE = 3;

const clean = (text = "") =>
  text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|`)/g, "")
    .replace(/(^|\s)[*_](\S[^*_]*\S|\S)[*_](?=\s|[.,;:!?]|$)/g, "$1$2")
    .trim();

function toPart(block: ContentBlock): Part | null {
  const text = clean(block.text);
  if (block.type === "text") return text ? { kind: "text", text } : null;
  if (block.type === "callout") return text ? { kind: "key", text } : null;
  if (block.type === "image") return block.url ? { kind: "image", url: block.url, caption: block.caption ?? block.alt ?? "" } : null;
  if (block.type === "list") {
    const items = (block.items ?? []).map(clean).filter(Boolean);
    return items.length > 0 ? { kind: "list", intro: text, items, ordered: !!block.ordered } : null;
  }
  return null;
}

/** Texte simple du serveur, quand la leçon n'a pas de blocs. */
export function markdownToBlocks(markdown: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  for (const chunk of markdown.split(/\n\s*\n|\n(?=#)|(?<=^#.*)\n/m)) {
    const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    const isItem = (line: string) => /^([-*•]|\d+[.)])\s+/.test(line);
    if (/^#+\s/.test(lines[0])) blocks.push({ type: "header", text: lines[0].replace(/^#+\s*/, "") });
    else if (lines.some(isItem)) {
      const intro = lines.filter((line) => !isItem(line)).join(" ");
      const items = lines.filter(isItem).map((line) => line.replace(/^([-*•]|\d+[.)])\s+/, ""));
      blocks.push({ type: "list", text: intro, items, ordered: /^\d/.test(lines.find(isItem)!) });
    } else if (lines[0].startsWith(">")) {
      blocks.push({ type: "callout", text: lines.map((line) => line.replace(/^>\s*/, "")).join(" ") });
    } else if (!/^[-*_]{3,}$/.test(lines[0])) blocks.push({ type: "text", text: lines.join(" ") });
  }
  return blocks;
}

/** Une idée par page : un titre en ouvre une, une question a la sienne. */
export function toPages(lesson: Pick<LessonDetail, "content" | "contentBlocks">): Page[] {
  const blocks = lesson.contentBlocks?.length ? lesson.contentBlocks : markdownToBlocks(lesson.content ?? "");
  const pages: Page[] = [];
  let current: Extract<Page, { kind: "read" }> | null = null;

  for (const block of blocks) {
    if (block.type === "divider") current = null;
    else if (block.type === "header") pages.push((current = { kind: "read", title: clean(block.text), parts: [] }));
    else if (block.type === "miniQuiz") {
      current = null;
      const { question, choices, correctIndex, explanation } = block;
      if (question && choices && correctIndex !== undefined && choices[correctIndex] !== undefined)
        pages.push({ kind: "ask", question, choices, correct: correctIndex, explanation: explanation ?? "" });
    } else {
      const part = toPart(block);
      if (!part) continue;
      if (!current || current.parts.length >= PARTS_PER_PAGE) pages.push((current = { kind: "read", title: null, parts: [] }));
      current.parts.push(part);
    }
  }
  return pages.filter((page) => page.kind === "ask" || page.parts.length > 0 || page.title);
}

/** La leçon à faire : la première pas encore terminée. */
export const nextLesson = (lessons: LessonWithProgress[]) =>
  [...lessons].sort((a, b) => a.order - b.order).find((lesson) => !lesson.progress.completed) ?? null;

export type Topic = "budget" | "savings" | "credit" | "other";

/** Le serveur ne donne pas de sujet : on le lit dans le titre. */
export function topicOf({ title }: Pick<PathSummary, "title">): Topic {
  const plain = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/budget|depense/.test(plain)) return "budget";
  if (/epargn|economi|mettre de cote/.test(plain)) return "savings";
  if (/credit|emprunt|dette/.test(plain)) return "credit";
  return "other";
}
