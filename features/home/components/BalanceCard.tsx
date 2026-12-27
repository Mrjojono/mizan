import { StyleSheet, Text, View } from "react-native";
import { AnimatedBalance, tiltFromAmounts } from "@/components/brand";
import { Band } from "@/components/ui/Band";
import { InOutLegend } from "@/components/money/InOutLegend";
import { currentMonth, ofMonth } from "@/lib/dates";
import { colors, type } from "@/theme";

type Props = { moneyIn: number; moneyOut: number; estimated: boolean };

/** La balance du mois, avec les vrais montants. */
export function BalanceCard({ moneyIn, moneyOut, estimated }: Props) {
  const lighter = 0.86;
  return (
    <Band>
      <Text accessibilityRole="header" style={styles.title}>
        {estimated ? "Votre balance habituelle" : `Votre balance ${ofMonth(currentMonth().month)}`}
      </Text>
      <View style={styles.visual}>
        <AnimatedBalance
          size={300}
          tilt={tiltFromAmounts(moneyIn, moneyOut)}
          leftScale={moneyIn >= moneyOut ? 1 : lighter}
          rightScale={moneyOut > moneyIn ? 1 : lighter}
          label={moneyIn >= moneyOut ? "Les entrées pèsent plus que les sorties" : "Les sorties pèsent plus que les entrées"}
        />
      </View>
      <InOutLegend moneyIn={moneyIn} moneyOut={moneyOut} period={estimated ? "par mois" : "ce mois-ci"} />
    </Band>
  );
}

const styles = StyleSheet.create({
  title: { ...type.title3, color: colors.ink },
  visual: { alignItems: "center" },
});
