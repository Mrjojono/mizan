import { CalendarCheck, Hourglass, PiggyBank } from "lucide-react-native";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { useSavingsHabits, useSavingsRate } from "@/queries/useSavings";

/** Ce que les comptes disent de l'épargne, à côté des objectifs. */
export function SavingsHabits() {
  const { data: rate } = useSavingsRate();
  const { frequency, retention } = useSavingsHabits();
  if (!rate && !frequency && !retention) return null;

  return (
    <Section title="Vos habitudes">
      {rate ? (
        <ListRow
          icon={(p) => <PiggyBank {...p} />}
          title="Part gardée"
          text={rate.savingsRate < 0 ? "Il sort plus que ce qui entre" : "De ce qui entre chaque mois"}
          value={`${Math.max(0, Math.round(rate.savingsRate))}\u00A0%`}
        />
      ) : null}
      {frequency ? (
        <ListRow
          icon={(p) => <CalendarCheck {...p} />}
          title="Régularité"
          text="Mois où vous avez épargné"
          value={`${frequency.monthsWithSavings} sur ${frequency.totalMonths}`}
        />
      ) : null}
      {retention ? (
        <ListRow
          icon={(p) => <Hourglass {...p} />}
          title="Durée"
          text="Temps que l’argent reste de côté"
          value={`${Math.round(retention.averageRetentionDays)} jours`}
        />
      ) : null}
    </Section>
  );
}
