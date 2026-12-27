import { categoryOf } from "@/components/money/categories";
import { ListRow } from "@/components/ui/ListRow";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import type { Upcoming } from "../forecast";

export function ChargeRow({ charge, onPress }: { charge: Upcoming; onPress: () => void }) {
  const { Icon } = categoryOf(charge.category);
  return (
    <ListRow
      icon={(p) => <Icon {...p} />}
      title={charge.label}
      text={dayLabel(charge.date)}
      value={formatFcfa(charge.amount)}
      onPress={onPress}
    />
  );
}
