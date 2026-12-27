import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { dayLabel } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { shortfallTitle } from "../components/ShortfallCard";
import type { ForecastStep } from "../forecast";
import { useForecast } from "../hooks/useForecast";
import { styles } from "./ShortfallScreen.styles";

function Step({ step }: { step: ForecastStep }) {
  return (
    <View accessible style={styles.step}>
      <View style={styles.what}>
        <Text style={styles.label}>{step.label}</Text>
        <Text style={styles.detail}>
          {dayLabel(step.date)}, {formatFcfa(-step.amount)}
        </Text>
      </View>
      <Text style={[styles.balance, step.balance < 0 && styles.negative]}>{formatFcfa(step.balance)}</Text>
    </View>
  );
}

/** Le calcul derrière l'alerte : le solde, puis chaque prélèvement attendu. */
export function ShortfallScreen() {
  const router = useRouter();
  const { balance, steps, shortfall } = useForecast();

  return (
    <FormScreen
      title={shortfall ? shortfallTitle(shortfall) : "Vos prochains prélèvements passent"}
      subtitle="Calcul fait sans nouveau revenu d’ici là."
      footer={<Button label="Voir mes dépenses" onPress={() => router.dismissTo("/(tabs)/analysis")} />}
    >
      {balance === null ? null : (
        <View style={styles.sheet}>
          <View accessible style={styles.step}>
            <Text style={[styles.label, styles.what]}>Aujourd’hui</Text>
            <Text style={styles.balance}>{formatFcfa(balance)}</Text>
          </View>
          {steps.map((step) => (
            <Step key={`${step.label}-${step.date.getTime()}`} step={step} />
          ))}
        </View>
      )}
    </FormScreen>
  );
}
