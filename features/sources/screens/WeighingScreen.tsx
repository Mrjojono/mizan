import { useEffect } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { AnimatedBalance } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { StepLine } from "../components/StepLine";
import { useGoHome } from "../hooks/useGoHome";
import { useWeighing, type WeighingStep } from "../hooks/useWeighing";
import { styles } from "./sources.styles";

const TITLES: Record<WeighingStep, string> = {
  reading: "Nous pesons vos six derniers mois",
  computing: "Nous pesons vos six derniers mois",
  done: "Nous pesons vos six derniers mois",
  empty: "Aucune opération dans vos SMS pour l’instant",
  error: "La pesée s’est arrêtée",
};

export function WeighingScreen() {
  const router = useRouter();
  const goHome = useGoHome();
  const { step, error, retry } = useWeighing();
  const working = step === "reading" || step === "computing" || step === "done";

  useEffect(() => {
    if (step === "done") router.replace("/sms/first");
  }, [router, step]);

  return (
    <FormScreen
      onBack={working ? null : undefined}
      visual={<AnimatedBalance size={300} loading={working} label={working ? "Pesée en cours" : "Balance à l’arrêt"} />}
      title={TITLES[step]}
      subtitle={
        step === "empty" ? "Mizan pèsera vos opérations dès le prochain message. En attendant, vous pouvez saisir vos montants." : error || undefined
      }
      footer={
        working ? null : (
          <>
            {step === "empty" ? (
              <Button label="Saisir mes montants" onPress={() => router.replace("/sms/amounts")} />
            ) : (
              <Button label="Réessayer" onPress={retry} />
            )}
            <Button variant="soft" label="Aller à l’accueil" onPress={goHome} />
          </>
        )
      }
    >
      {working ? (
        <View style={styles.points}>
          <StepLine label="Recherche des opérations dans vos SMS" state={step === "reading" ? "running" : "done"} />
          <StepLine
            label="Calcul de votre équilibre"
            state={step === "reading" ? "waiting" : step === "computing" ? "running" : "done"}
          />
        </View>
      ) : null}
    </FormScreen>
  );
}
