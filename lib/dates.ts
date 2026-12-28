const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** Mois au format du serveur : 1 pour janvier. */
export function currentMonth() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export const monthName = (month: number) => MONTHS[month - 1];

/** « En juin » */
export const inMonth = (month: number) => `En ${monthName(month)}`;

/** « de juin », « d’avril » */
export const ofMonth = (month: number) => {
  const name = monthName(month);
  return /^[aeiouh]/.test(name) ? `d’${name}` : `de ${name}`;
};

/** « 1er juillet », jamais coupé en fin de ligne */
export const dayLabel = (date: Date) => {
  const day = date.getDate();
  return `${day === 1 ? "1er" : day}\u00A0${monthName(date.getMonth() + 1)}`;
};

/** Un mois, sans jour : `month` va de 1 à 12. */
export type YearMonth = { year: number; month: number };

const toIndex = ({ year, month }: YearMonth) => year * 12 + month - 1;

export const addMonths = (from: YearMonth, count: number): YearMonth => {
  const index = toIndex(from) + count;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
};

export const monthsBetween = (from: YearMonth, to: YearMonth) => toIndex(to) - toIndex(from);

/** « 2027-04 » ou « 2027-04-30 ». null si ce n'est pas une date. */
export const parseMonth = (text: string | undefined): YearMonth | null => {
  const match = /^(\d{4})-(\d{2})/.exec(text ?? "");
  const month = Number(match?.[2]);
  return match && month >= 1 && month <= 12 ? { year: Number(match[1]), month } : null;
};

/** Dernier jour du mois, au format du serveur : « 2027-04-30 » */
export const lastDayOf = ({ year, month }: YearMonth) => {
  const day = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${year}-${String(month).padStart(2, "0")}-${day}`;
};

/** « avril 2027 », jamais coupé en fin de ligne */
export const monthYear = ({ year, month }: YearMonth) => `${monthName(month)}\u00A0${year}`;
