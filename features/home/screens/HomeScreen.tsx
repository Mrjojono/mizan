import { ActivityIndicator, Text, View } from "react-native";
import { TabScreen } from "@/components/ui/TabScreen";
import { ChallengeCard } from "@/features/challenge/components/ChallengeCard";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { useMonthTotals } from "@/features/sources/hooks/useMonthTotals";
import { useSources } from "@/features/sources/sourcesStore";
import { CountUp, Enter } from "@/motion";
import { colors } from "@/theme";
import { BalanceCard } from "../components/BalanceCard";
import { EmptyHome } from "../components/EmptyHome";
import { HomeTop } from "../components/HomeTop";
import { ShortfallCard } from "../components/ShortfallCard";
import { UpcomingCharges } from "../components/UpcomingCharges";
import { useForecast } from "../hooks/useForecast";
import { styles } from "./HomeScreen.styles";

/** Dit le sens du montant, pour ne jamais écrire « il vous reste −40 000 F ». */
const amountLabel = (amount: number, monthly: boolean) => {
  if (monthly) return amount < 0 ? "Il manque chaque mois" : "Il vous reste chaque mois";
  return amount < 0 ? "Découvert d’environ" : "Il vous reste environ";
};

export function HomeScreen() {
  const refresh = useRefresh();
  const { sms } = useSources();
  const { totals, estimated, isLoading } = useMonthTotals();
  const { balance, shortfall, upcoming } = useForecast();
  const amount = balance ?? (totals ? totals.moneyIn - totals.moneyOut : 0);

  return (
    <TabScreen onRefresh={refresh}>
      <HomeTop />
      {isLoading ? <ActivityIndicator size="large" color={colors.ink} style={styles.loading} /> : null}
      {!isLoading && !totals ? <EmptyHome reading={sms.bank.on || sms.mobileMoney.on} /> : null}
      {totals ? (
        <>
          <View>
            <Text style={styles.label}>{amountLabel(amount, balance === null)}</Text>
            <CountUp value={Math.abs(amount)} style={styles.amount} />
          </View>
          {shortfall ? (
            <Enter index={1}>
              <ShortfallCard step={shortfall} />
            </Enter>
          ) : null}
          <BalanceCard {...totals} estimated={estimated} />
          {upcoming.length > 0 ? <UpcomingCharges charges={upcoming} /> : null}
          <ChallengeCard />
        </>
      ) : null}
    </TabScreen>
  );
}
