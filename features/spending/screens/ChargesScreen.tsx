import { useState } from "react";
import { Text } from "react-native";
import { categoryOf } from "@/components/money/categories";
import { DetailSheet } from "@/components/ui/DetailSheet";
import { FormScreen } from "@/components/ui/FormScreen";
import { LoadFailed } from "@/components/ui/LoadFailed";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { Skeleton } from "@/components/ui/Skeleton";
import { isFailure } from "@/lib/errors";
import { formatFcfa } from "@/lib/money";
import { useExpensesRecurring } from "@/queries/useAnalysis";
import type { RecurringExpenseItemDto } from "@/types/analytics";
import { chargeDetail, chargeText } from "../chargeDetail";
import { styles } from "./SpendingScreen.styles";

/** Ce qui part à intervalle régulier. */
export function ChargesScreen() {
  const { data, isLoading, error, refetch } = useExpensesRecurring();
  const [opened, setOpened] = useState<RecurringExpenseItemDto | null>(null);
  const items = [...(data?.recurringExpenses ?? [])].sort((a, b) => b.averageAmount - a.averageAmount);

  if (!data && isFailure(error))
    return (
      <FormScreen title="Charges fixes" footer={null}>
        <LoadFailed title="Vos charges n’ont pas pu être chargées" onRetry={refetch} />
      </FormScreen>
    );

  return (
    <FormScreen
      title={data ? `${formatFcfa(data.totalRecurringAmount)} partent régulièrement` : "Charges fixes"}
      subtitle="Mizan les repère quand un même paiement revient."
      footer={null}
    >
      {items.length > 0 ? (
        <Section title="Vos prélèvements">
          {items.map((item) => {
            const { Icon } = categoryOf(item.category);
            return (
              <ListRow
                key={`${item.description}-${item.averageAmount}`}
                icon={(p) => <Icon {...p} />}
                title={item.description}
                text={chargeText(item)}
                value={formatFcfa(item.averageAmount)}
                onPress={() => setOpened(item)}
              />
            );
          })}
        </Section>
      ) : isLoading ? (
        <Skeleton rows={4} />
      ) : (
        <Text style={styles.text}>Aucune charge repérée pour l’instant.</Text>
      )}
      <DetailSheet detail={opened && chargeDetail(opened)} onClose={() => setOpened(null)} />
    </FormScreen>
  );
}
