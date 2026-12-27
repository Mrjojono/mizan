import { Text } from "react-native";
import { ArrowDownLeft } from "lucide-react-native";
import { categoryOf } from "@/components/money/categories";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { CategoryList } from "@/features/spending/components/CategoryList";
import { dayLabel, type YearMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { useExpensesCategories, useExpensesVariable } from "@/queries/useAnalysis";
import type { RevenueSourceDto } from "@/types/analytics";
import { styles } from "../screens/MonthsScreen.styles";

const SHOWN = 5;

/** D'où l'argent est venu et où il est parti, pour le mois choisi. */
export function MonthDetail({ month, sources }: { month: YearMonth; sources: RevenueSourceDto[] }) {
  const expenses = useExpensesCategories(month).data?.categories ?? [];
  const variable = useExpensesVariable(month).data?.variableTransactions ?? [];
  const biggest = [...variable].sort((a, b) => b.amount - a.amount).slice(0, SHOWN);

  return (
    <>
      {sources.length > 0 ? (
        <Section title="D’où il vient">
          {[...sources].sort((a, b) => b.amount - a.amount).map((source) => (
            <ListRow
              key={source.category}
              icon={(p) => <ArrowDownLeft {...p} />}
              tone="good"
              title={categoryOf(source.category).label}
              text={`${Math.round(source.percent)}\u00A0% de ce qui est entré`}
              value={formatFcfa(source.amount)}
            />
          ))}
        </Section>
      ) : null}
      {expenses.length > 0 ? (
        <CategoryList title="Où il part" month={month} categories={expenses} />
      ) : null}
      {biggest.length > 0 ? (
        <Section title="Les plus grosses dépenses ponctuelles">
          <Text style={styles.text}>Sans les charges qui reviennent chaque mois.</Text>
          {biggest.map((item) => (
            <ListRow
              key={`${item.date}-${item.description}-${item.amount}`}
              title={item.description}
              text={dayLabel(new Date(item.date))}
              value={formatFcfa(item.amount)}
            />
          ))}
        </Section>
      ) : null}
    </>
  );
}
