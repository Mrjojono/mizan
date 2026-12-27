import { ActivityIndicator } from "react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { colors } from "@/theme";

/** Leçon ou parcours en chargement, ou impossible à charger. */
export function LoadState({ loading, onRetry }: { loading: boolean; onRetry: () => void }) {
  if (loading)
    return (
      <FormScreen title="" footer={null}>
        <ActivityIndicator size="large" color={colors.ink} />
      </FormScreen>
    );
  return (
    <FormScreen
      title="Ce contenu n’a pas pu être chargé"
      subtitle="Vérifiez votre connexion, puis réessayez."
      footer={<Button label="Réessayer" onPress={onRetry} />}
    />
  );
}
