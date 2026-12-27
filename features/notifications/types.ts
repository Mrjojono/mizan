import { BookOpen, CalendarDays, CircleCheck, Lightbulb, Megaphone, Scale, Settings, type LucideIcon } from "lucide-react-native";
import type { Notification } from "@/services/notifications";

type Kind = {
  Icon: LucideIcon;
  /** Réglage : ce que la personne reçoit, dit simplement. */
  title: string;
  text: string;
};

export const KINDS: Record<Notification["type"], Kind> = {
  ADVICE: { Icon: Lightbulb, title: "Alertes et conseils", text: "Risque de découvert, geste utile" },
  SCORE_CHANGE: { Icon: Scale, title: "Changement d’équilibre", text: "Quand votre score bouge" },
  WEEKLY_DIGEST: { Icon: CalendarDays, title: "Résumé de la semaine", text: "Ce qui est entré et sorti" },
  EDUCATIONAL: { Icon: BookOpen, title: "Leçons", text: "Quand une nouvelle leçon arrive" },
  ELIGIBILITY: { Icon: CircleCheck, title: "Produits de la banque", text: "Quand vous pouvez y prétendre" },
  ADMIN_BROADCAST: { Icon: Megaphone, title: "Annonces", text: "Informations de votre banque" },
  SYSTEM: { Icon: Settings, title: "Compte et sécurité", text: "Connexion, mot de passe" },
};
