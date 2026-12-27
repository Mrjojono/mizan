import {
  Banknote, Bus, Clapperboard, Ellipsis, GraduationCap, HeartPulse, House, Landmark, PiggyBank,
  Receipt, ShoppingBag, Smartphone, Soup, type LucideIcon,
} from "lucide-react-native";

type Category = { label: string; Icon: LucideIcon };

const OTHER: Category = { label: "Autres", Icon: Ellipsis };
const FOOD: Category = { label: "Nourriture", Icon: Soup };

/** Codes du serveur. Un code inconnu garde son nom, écrit proprement. */
const CATEGORIES: Record<string, Category> = {
  LOGEMENT: { label: "Logement", Icon: House },
  NOURRITURE: FOOD,
  ALIMENTATION: FOOD,
  TRANSPORT: { label: "Transport", Icon: Bus },
  SANTE: { label: "Santé", Icon: HeartPulse },
  LOISIRS: { label: "Loisirs", Icon: Clapperboard },
  EDUCATION: { label: "Éducation", Icon: GraduationCap },
  SHOPPING: { label: "Achats", Icon: ShoppingBag },
  TELECOM: { label: "Téléphone", Icon: Smartphone },
  SERVICES: { label: "Services", Icon: Receipt },
  EPARGNE: { label: "Épargne", Icon: PiggyBank },
  RETRAIT: { label: "Retraits", Icon: Banknote },
  FRAIS: { label: "Frais bancaires", Icon: Landmark },
  AUTRES: OTHER,
  DIVERS: OTHER,
};

const plain = (code: string) => code.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

export function categoryOf(code: string): Category {
  const known = CATEGORIES[plain(code)];
  if (known) return known;
  const name = code.replace(/_/g, " ").toLowerCase();
  return name ? { ...OTHER, label: name[0].toUpperCase() + name.slice(1) } : OTHER;
}
