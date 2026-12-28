import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { CalendarClock, ChartNoAxesColumn } from "lucide-react-native";
import { Basket } from "@/components/brand";
import { Bar } from "@/components/ui/Bar";
import { Button } from "@/components/ui/Button";
import { LoadFailed } from "@/components/ui/LoadFailed";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { TabScreen } from "@/components/ui/TabScreen";
import { Skeleton } from "@/components/ui/Skeleton";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { currentMonth, ofMonth } from "@/lib/dates";
import { isFailure } from "@/lib/errors";
import { formatFcfa } from "@/lib/money";
import { Cascade, CountUp } from "@/motion";
import { useExpensesCategories, useExpensesRecurring, useFullOverview } from "@/queries/useAnalysis";
import { CategoryList } from "../components/CategoryList";
import { styles } from "./SpendingScreen.styles";

export function SpendingScreen() {
  const router = useRouter();
  const refresh = useRefresh();
  const month = currentMonth();
  const { data, isLoading, error } = useExpensesCategories(month);
  const { data: overview } = useFullOverview(month);
  const { data: recurring } = useExpensesRecurring();

  const failed = !data && isFailure(error);
  const total = data?.totalExpenses ?? 0;
  const income = overview?.cashFlow?.totalCredits.amount ?? 0;
  const share = income > 0 ? total / income : null;

  return (
    <TabScreen onRefresh={refresh}>
      <Text accessibilityRole="header" style={styles.title}>
        Dépenses {ofMonth(month.month)}
      </Text>
      {isLoading ? <Skeleton amount rows={5} /> : null}
      {failed ? <LoadFailed title="Vos dépenses n’ont pas pu être chargées" onRetry={refresh} /> : null}
      {!isLoading && !failed && total === 0 ? (
        <View style={styles.empty}>
          <Basket size={120} />
          <Text style={styles.text}>
            Aucune dépense ce mois-ci. Elles apparaîtront ici dès le prochain SMS de votre banque ou de votre mobile money.
          </Text>
          <Button variant="soft" label="Choisir ce que Mizan lit" onPress={() => router.push("/sms/settings")} />
        </View>
      ) : null}
      {total > 0 ? (
        <Cascade>
          <View style={styles.hero}>
            <CountUp value={total} style={styles.amount} />
            <Basket size={84} />
          </View>
          {share !== null ? (
            <View style={styles.share}>
              <Text style={styles.shareText}>
                {share <= 1
                  ? `Vous avez dépensé ${Math.round(share * 100)}\u00A0% de ce qui est entré.`
                  : `Vous avez dépensé ${formatFcfa(total - income)} de plus que ce qui est entré.`}
              </Text>
              <View style={styles.bar}>
                <Bar value={share} />
              </View>
            </View>
          ) : null}
          <CategoryList title="Où ça part" month={month} categories={data?.categories ?? []} />
        </Cascade>
      ) : null}
      <Section title="Pour aller plus loin">
        {recurring && recurring.totalRecurringCount > 0 ? (
          <ListRow
            icon={(p) => <CalendarClock {...p} />}
            title="Charges fixes"
            text={`${recurring.totalRecurringCount} prélèvement${recurring.totalRecurringCount > 1 ? "s" : ""}`}
            value={formatFcfa(recurring.totalRecurringAmount)}
            onPress={() => router.push("/charges")}
          />
        ) : null}
        <ListRow
          icon={(p) => <ChartNoAxesColumn {...p} />}
          title="Mois par mois"
          text="Entrées et sorties sur six mois"
          onPress={() => router.push("/analyse")}
        />
      </Section>
    </TabScreen>
  );
}
