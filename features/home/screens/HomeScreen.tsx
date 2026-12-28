import { TabScreen } from "@/components/ui/TabScreen";
import { LoadFailed } from "@/components/ui/LoadFailed";
import { Skeleton } from "@/components/ui/Skeleton";
import { ChallengeCard } from "@/features/challenge/components/ChallengeCard";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { useMonthTotals } from "@/features/sources/hooks/useMonthTotals";
import { useSources } from "@/features/sources/sourcesStore";
import { Cascade } from "@/motion";
import { BalanceCard } from "../components/BalanceCard";
import { BalanceHero } from "../components/BalanceHero";
import { EmptyHome } from "../components/EmptyHome";
import { HomeTop } from "../components/HomeTop";
import { ShortfallCard } from "../components/ShortfallCard";
import { UpcomingCharges } from "../components/UpcomingCharges";
import { useForecast } from "../hooks/useForecast";

export function HomeScreen() {
  const refresh = useRefresh();
  const { sms } = useSources();
  const { totals, estimated, isLoading, failed } = useMonthTotals();
  const { balance, days, alert, upcoming } = useForecast();
  const amount = balance ?? (totals ? totals.moneyIn - totals.moneyOut : 0);

  return (
    <TabScreen onRefresh={refresh}>
      <HomeTop />
      {isLoading ? <Skeleton amount band rows={3} /> : null}
      {failed ? <LoadFailed title="Vos chiffres n’ont pas pu être chargés" onRetry={refresh} /> : null}
      {!isLoading && !failed && !totals ? <EmptyHome reading={sms.bank.on || sms.mobileMoney.on} /> : null}
      {totals ? (
        <Cascade>
          <BalanceHero amount={amount} monthly={balance === null} days={days} />
          {alert ? <ShortfallCard title={alert} /> : null}
          <BalanceCard {...totals} estimated={estimated} />
          {upcoming.length > 0 ? <UpcomingCharges charges={upcoming} /> : null}
          <ChallengeCard />
        </Cascade>
      ) : null}
    </TabScreen>
  );
}
