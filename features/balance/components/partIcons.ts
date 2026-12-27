import { CalendarCheck, FileText, PiggyBank, ShoppingBasket, type LucideIcon } from "lucide-react-native";
import type { PartId } from "../score";

export const PART_ICONS: Record<PartId, LucideIcon> = {
  C1_expenses: ShoppingBasket,
  C2_debt: FileText,
  C3_savings: PiggyBank,
  C4_stability: CalendarCheck,
};
