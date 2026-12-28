import type { ErrorBoundaryProps } from "expo-router";
import { EmptyBalance } from "@/components/brand";
import { Button } from "./Button";
import { FormScreen } from "./FormScreen";

/** Une erreur imprévue : on le dit simplement, et on propose de repartir. */
export const CrashScreen = ({ retry }: ErrorBoundaryProps) => (
  <FormScreen
    onBack={null}
    visual={<EmptyBalance />}
    title="Mizan a trébuché"
    subtitle="Rien n’a changé sur vos comptes. Réessayez, ou fermez puis rouvrez l’app."
    footer={<Button label="Réessayer" onPress={() => void retry()} />}
  />
);
