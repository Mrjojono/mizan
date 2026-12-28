import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { NoteCard } from "@/components/ui/NoteCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { inMonth, monthName } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { capitalize } from "@/lib/words";
import { colors } from "@/theme";
import { MonthBars } from "../components/MonthBars";
import { MonthDetail } from "../components/MonthDetail";
import { useMonthFlows } from "../hooks/useMonthFlows";
import { hasFlow, shortOfUsual, type MonthFlow } from "../months";
import { styles } from "./MonthsScreen.styles";

/** La phrase qui résume le mois choisi. */
function titleOf(flow: MonthFlow, isCurrent: boolean) {
  const when = inMonth(flow.month.month);
  if (!hasFlow(flow)) return `${when}, aucune opération`;
  const left = flow.moneyIn - flow.moneyOut;
  if (left < 0) return `${when}, il est sorti plus qu’il n’est entré`;
  return isCurrent ? `${when}, il reste ${formatFcfa(left)} pour l’instant` : `${when}, il est resté ${formatFcfa(left)}`;
}

const Amount = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <View accessible>
    <View style={styles.legend}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.text}>{label}</Text>
    </View>
    <Text style={styles.amount}>{formatFcfa(value)}</Text>
  </View>
);

/** Six mois côte à côte, puis le détail de celui qu'on touche. */
export function MonthsScreen() {
  const router = useRouter();
  const { flows, sources, isLoading, failed, retry } = useMonthFlows();
  const last = flows.length - 1;
  const [selected, setSelected] = useState(last);

  if (isLoading || !flows.some(hasFlow))
    return (
      <FormScreen
        title="Mois par mois"
        subtitle={
          isLoading
            ? undefined
            : failed
              ? "Vos chiffres n’ont pas pu être chargés. Vérifiez votre connexion."
              : "Vos mois apparaîtront ici dès que Mizan aura lu des opérations."
        }
        footer={
          isLoading ? null : failed ? (
            <Button label="Réessayer" onPress={retry} />
          ) : (
            <Button label="Choisir ce que Mizan lit" onPress={() => router.push("/sms/settings")} />
          )
        }
      >
        {isLoading ? <Skeleton band rows={3} /> : null}
      </FormScreen>
    );

  const flow = flows[selected];
  const missing = shortOfUsual(flows, selected);
  return (
    <FormScreen title={titleOf(flow, selected === last)} footer={null}>
      <MonthBars flows={flows} selected={selected} onSelect={setSelected} />
      <View style={styles.amounts}>
        <Amount label="Entré" value={flow.moneyIn} color={colors.lagoon} />
        <Amount label="Sorti" value={flow.moneyOut} color={colors.saffron} />
      </View>
      {missing !== null ? (
        <NoteCard
          title={`${capitalize(monthName(flow.month.month))} était un mois creux`}
          text={`${formatFcfa(missing)} de moins que vos autres mois. Une réserve sert à passer ce genre de mois.`}
        >
          <Button variant="link" label="Créer une réserve" onPress={() => router.push("/goal/new")} />
        </NoteCard>
      ) : null}
      <MonthDetail month={flow.month} sources={sources[selected]} />
    </FormScreen>
  );
}
