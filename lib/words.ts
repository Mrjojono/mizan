const WORDS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];

/** « trois objectifs », « 12 objectifs » */
export const countOf = (count: number, noun: string) => `${WORDS[count] ?? count} ${noun}${count > 1 ? "s" : ""}`;

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** « 1 bonne réponse », « 3 bonnes réponses » */
export const goodAnswers = (count: number) => (count > 1 ? `${count} bonnes réponses` : `${count} bonne réponse`);

/** « Afi Mensah » devient « AM ». */
export const initialsOf = (name: string) =>
  name
    .split(/[\s.@_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "?";
