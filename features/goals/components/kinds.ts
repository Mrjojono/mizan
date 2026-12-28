import { BookOpen, Gift, House, MoonStar, Plane, ShieldCheck, Smartphone, Target, type LucideIcon } from "lucide-react-native";

/** Projets proposés. `words` retrouve l'icône d'après le nom : le serveur ne garde que lui. */
const ALL: { label: string; Icon: LucideIcon; words: RegExp }[] = [
  { label: "Tabaski", Icon: MoonStar, words: /tabaski|korit|ramadan|a[iï]d/i },
  { label: "Rentrée scolaire", Icon: BookOpen, words: /rentr[ée]e|[ée]cole|scolar|scolaire|[ée]tude/i },
  { label: "Imprévus", Icon: ShieldCheck, words: /impr[ée]vu|urgence|secours|sant[ée]/i },
  { label: "Logement", Icon: House, words: /logement|maison|loyer|terrain|appart/i },
  { label: "Voyage", Icon: Plane, words: /voyage|vacance|billet|p[èe]lerinage/i },
  { label: "Mariage ou baptême", Icon: Gift, words: /mariage|bapt[êe]me|f[êe]te|cadeau/i },
];

export const GOAL_KINDS = ALL.map(({ label, Icon }) => ({ label, Icon }));

export function goalIcon(name: string): LucideIcon {
  if (/t[ée]l[ée]phone|ordinateur/i.test(name)) return Smartphone;
  return ALL.find(({ words }) => words.test(name))?.Icon ?? Target;
}
