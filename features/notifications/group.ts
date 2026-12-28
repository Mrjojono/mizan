export type Dated = { createdAt: string };
export type Group<T> = { title: string; items: T[] };

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
/** Jours de calendrier entre deux dates : hier soir compte pour un jour. */
const daysAgo = (iso: string, now: Date) => Math.round((startOfDay(now) - startOfDay(new Date(iso))) / 864e5);

const TITLES = ["Aujourd’hui", "Cette semaine", "Plus ancien"];

/** Du plus récent au plus ancien, sans groupe vide. */
export function groupByDay<T extends Dated>(items: T[], now: Date): Group<T>[] {
  const groups: Group<T>[] = TITLES.map((title) => ({ title, items: [] }));
  for (const item of [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    const days = daysAgo(item.createdAt, now);
    groups[days <= 0 ? 0 : days < 7 ? 1 : 2].items.push(item);
  }
  return groups.filter((group) => group.items.length > 0);
}

const WEEKDAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

/** « Il y a 5 min », « Il y a 3 h », « Hier », « Mardi », puis la date. */
export function whenText(iso: string, now: Date, dayLabel: (date: Date) => string): string {
  const date = new Date(iso);
  const minutes = Math.floor((now.getTime() - date.getTime()) / 60_000);
  const days = daysAgo(iso, now);
  if (days <= 0) {
    if (minutes < 1) return "À l’instant";
    return minutes < 60 ? `Il y a ${minutes} min` : `Il y a ${Math.floor(minutes / 60)} h`;
  }
  if (days === 1) return "Hier";
  return days < 7 ? WEEKDAYS[date.getDay()] : dayLabel(date);
}

/** Un lien reçu n'ouvre que des écrans de l'app. */
export const isInAppLink = (link?: string): link is string => !!link && /^\/(?!\/)/.test(link);
