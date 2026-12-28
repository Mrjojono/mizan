import { useState } from "react";
import { useRouter } from "expo-router";
import { DetailSheet } from "@/components/ui/DetailSheet";
import { Section } from "@/components/ui/Section";
import { chargeDetail } from "@/features/spending/chargeDetail";
import { useExpensesRecurring } from "@/queries/useAnalysis";
import type { Upcoming } from "../forecast";
import { ChargeRow } from "./ChargeRow";

const SHOWN = 3;

/** Les prochains prélèvements. Toucher une ligne ouvre son détail sans quitter l'accueil. */
export function UpcomingCharges({ charges }: { charges: Upcoming[] }) {
  const router = useRouter();
  const { data } = useExpensesRecurring();
  const [opened, setOpened] = useState<string | null>(null);
  const item = data?.recurringExpenses.find(({ description }) => description === opened);
  const action = { label: "Voir toutes mes charges", onPress: () => router.push("/charges") };

  return (
    <Section title="À venir">
      {charges.slice(0, SHOWN).map((charge) => (
        <ChargeRow
          key={`${charge.label}-${charge.date.getTime()}`}
          charge={charge}
          onPress={() => setOpened(charge.label)}
        />
      ))}
      <DetailSheet detail={item ? { ...chargeDetail(item), action } : null} onClose={() => setOpened(null)} />
    </Section>
  );
}
