import { ActivityIndicator } from "react-native";
import { AnimatedBalance, tiltFromAmounts } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { currentMonth, inMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { colors } from "@/theme";
import { InOutLegend } from "@/components/money/InOutLegend";
import { useGoHome } from "../hooks/useGoHome";
import { useMonthTotals } from "../hooks/useMonthTotals";

export function FirstWeighScreen() {
  const goHome = useGoHome();
  const { totals, estimated, isLoading } = useMonthTotals();
  const { moneyIn, moneyOut } = totals ?? { moneyIn: 0, moneyOut: 0 };
  const left = moneyIn - moneyOut;
  const when = estimated ? "Chaque mois" : inMonth(currentMonth().month);

  const result = left >= 0 ? `${when}, il vous reste ${formatFcfa(left)}` : `${when}, il manque ${formatFcfa(-left)}`;
  const advice =
    left >= 0 ? "Voyons combien vous pouvez garder." : "Voyons quelles dépenses pèsent le plus lourd.";

  return (
    <FormScreen
      tint={colors.lagoonMist}
      onBack={estimated ? undefined : null}
      visual={
        isLoading ? (
          <ActivityIndicator size="large" color={colors.ink} />
        ) : (
          <AnimatedBalance
            size={300}
            tilt={tiltFromAmounts(moneyIn, moneyOut)}
            leftScale={left >= 0 ? 1 : 0.86}
            rightScale={left >= 0 ? 0.86 : 1}
            label={left >= 0 ? "Les entrées pèsent plus que les sorties" : "Les sorties pèsent plus que les entrées"}
          />
        )
      }
      title={totals ? result : "Rien à peser ce mois-ci"}
      subtitle={totals ? advice : "Votre balance bougera à la prochaine opération."}
      footer={<Button label="Voir mon accueil" onPress={goHome} />}
    >
      {totals ? (
        <InOutLegend moneyIn={moneyIn} moneyOut={moneyOut} period={estimated ? "par mois" : "ce mois-ci"} />
      ) : null}
    </FormScreen>
  );
}
