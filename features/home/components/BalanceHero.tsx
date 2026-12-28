import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { CountUp } from "@/motion";
import { colors, space, type } from "@/theme";
import type { DailyBalanceDto } from "@/types/analytics";
import { MIN_DAYS } from "../trend";
import { BalanceTrend } from "./BalanceTrend";

/** Dit le sens du montant, pour ne jamais écrire « il vous reste −40 000 F ». */
const labelOf = (amount: number, monthly: boolean) => {
  if (monthly) return amount < 0 ? "Il manque chaque mois" : "Il vous reste chaque mois";
  return amount < 0 ? "Découvert d’environ" : "Il vous reste environ";
};

type Props = { amount: number; /** Reste du mois calculé, faute de solde connu. */ monthly: boolean; days: DailyBalanceDto[] };

/** Le chiffre principal. Glisser sur la courbe le remplace par le solde du jour touché. */
export function BalanceHero({ amount, monthly, days }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked === null ? null : days[picked];

  return (
    <View style={styles.block}>
      <View>
        <Text style={styles.label}>{day ? `Le ${dayLabel(new Date(day.date))}` : labelOf(amount, monthly)}</Text>
        {day ? <Text style={styles.amount}>{formatFcfa(day.balance)}</Text> : null}
        {/* Reste monté, seulement caché : il ne recompte pas depuis zéro quand le doigt se lève. */}
        <View style={day ? styles.hidden : null}>
          <CountUp value={Math.abs(amount)} style={styles.amount} />
        </View>
      </View>
      {days.length >= MIN_DAYS ? <BalanceTrend days={days} onPick={setPicked} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: space.md },
  label: { ...type.body, color: colors.muted },
  amount: { ...type.amount, color: colors.ink },
  hidden: { display: "none" },
});
