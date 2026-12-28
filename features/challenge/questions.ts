import { ORDERS, TRUTHS, type Step } from "./pool.ts";

export type Side = { name: string; category: string; amount: number };

export type Question =
  | { kind: "guess"; id: string; subject: string; answer: number; amount: number; total: number }
  | { kind: "duel"; id: string; yearly: boolean; sides: [Side, Side] }
  | { kind: "order"; id: string; title: string; steps: Step[]; shown: number[]; why: string; pay: number | null }
  | { kind: "truth"; id: string; statement: string; answer: boolean; title: string; why: string };

export type ChallengeData = {
  categories: { category: string; amount: number }[];
  charges: { name: string; category: string; amount: number; frequency: string }[];
  income: number;
};

export const BILLS = 10;

/** Comment nommer une dépense dans la question. Sans nom clair, elle n'est pas posée. */
const SUBJECTS: Record<string, string> = {
  LOGEMENT: "votre logement",
  NOURRITURE: "la nourriture",
  ALIMENTATION: "la nourriture",
  TRANSPORT: "vos trajets",
  SANTE: "votre santé",
  LOISIRS: "vos loisirs",
  EDUCATION: "l’école et les études",
  SHOPPING: "vos achats",
  TELECOM: "le téléphone",
};
const plain = (code: string) => code.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

const PER_YEAR: Record<string, number> = { DAILY: 365, WEEKLY: 52, MONTHLY: 12, YEARLY: 1 };

/** Même jour, même tirage : rejouer ne change pas les questions. */
const pick = <T>(list: readonly T[], seed: number): T | undefined => list[((seed % list.length) + list.length) % list.length];

export const dayNumber = (date: Date) => Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);

function guess({ categories }: ChallengeData, day: number): Question | null {
  const total = categories.reduce((sum, item) => sum + item.amount, 0);
  const asked = categories
    .map((item) => ({ ...item, subject: SUBJECTS[plain(item.category)], answer: Math.round((item.amount / total) * BILLS) }))
    .filter((item) => item.subject && item.answer >= 1 && item.answer < BILLS)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);
  const item = pick(asked, day);
  if (!item) return null;
  return { kind: "guess", id: `guess-${plain(item.category)}`, subject: item.subject, answer: item.answer, amount: item.amount, total };
}

/** Deux montants assez proches pour hésiter, jamais égaux. */
function closePairs(sides: Side[]) {
  const pairs = sides.flatMap((a, i) => sides.slice(i + 1).map((b): [Side, Side] => [a, b]));
  const ratio = ([a, b]: [Side, Side]) => Math.max(a.amount, b.amount) / Math.min(a.amount, b.amount);
  return pairs.filter((pair) => ratio(pair) > 1.02 && ratio(pair) <= 4).sort((a, b) => ratio(a) - ratio(b)).slice(0, 4);
}

function duel({ charges, categories }: ChallengeData, day: number): Question | null {
  const yearly = charges
    .filter((charge) => charge.amount > 0)
    .map(({ name, category, amount, frequency }) => ({ name, category, amount: amount * (PER_YEAR[frequency.toUpperCase()] ?? 12) }));
  const monthly = categories
    .filter((item) => item.amount > 0 && SUBJECTS[plain(item.category)])
    .map((item) => ({ name: "", category: item.category, amount: item.amount }));

  const fromCharges = pick(closePairs(yearly), day);
  const pair = fromCharges ?? pick(closePairs(monthly), day);
  if (!pair) return null;
  const sides: [Side, Side] = day % 2 === 0 ? pair : [pair[1], pair[0]];
  return { kind: "duel", id: `duel-${sides.map((side) => side.name || side.category).sort().join("-")}`, yearly: !!fromCharges, sides };
}

function order({ income }: ChallengeData, day: number): Question {
  const { aboutPay, ...asked } = pick(ORDERS, day)!;
  // Jamais affiché dans le bon ordre.
  const shown = day % 2 === 0 ? [1, 2, 0] : [2, 0, 1];
  return { kind: "order", ...asked, id: `order-${asked.id}`, shown, pay: aboutPay && income > 0 ? income : null };
}

const truth = (day: number): Question => {
  const asked = pick(TRUTHS, day)!;
  return { kind: "truth", ...asked, id: `truth-${asked.id}` };
};

/** Quatre questions, ou trois quand il n'y a pas encore de chiffres. */
export function buildQuestions(data: ChallengeData, day: number): Question[] {
  const personal = [guess(data, day), duel(data, day)].filter((question) => question !== null);
  const general = [order(data, day), truth(day)];
  return personal.length > 0 ? [...personal, ...general] : [truth(day + 1), ...general];
}

/** Un billet d'écart compte comme gagné : c'est une estimation. */
export const guessWins = (answer: number, given: number) => Math.abs(answer - given) <= 1;
export const heavierSide = ([a, b]: [Side, Side]) => (a.amount > b.amount ? 0 : 1);
export const orderWins = (chosen: number[]) => chosen.length === 3 && chosen.every((step, rank) => step === rank);
