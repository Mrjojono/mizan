import { useRouter } from "expo-router";
import { EmptyBalance } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { useGoHome } from "../hooks/useGoHome";

export function WithoutSmsScreen() {
  const router = useRouter();
  const goHome = useGoHome();

  return (
    <FormScreen
      onBack={router.canGoBack() ? undefined : null}
      visual={<EmptyBalance />}
      title="Vous pouvez aussi peser à la main"
      subtitle="Notez votre salaire et vos charges fixes. Mizan fera le calcul, mais ne verra pas vos dépenses du jour."
      footer={
        <>
          <Button label="Saisir mes montants" onPress={() => router.push("/sms/amounts")} />
          <Button variant="soft" label="Plus tard" onPress={goHome} />
        </>
      }
    />
  );
}
