import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { CodeField } from "@/components/ui/CodeField";
import { FormScreen } from "@/components/ui/FormScreen";
import { block, colors, space, type } from "@/theme";

type Props = {
  secret: string;
  error: string;
  submitting: boolean;
  onEdit: () => void;
  onSubmit: (code: string) => void;
  onBack: () => void;
  onOpenApp: () => void;
};

const inGroups = (secret: string) => secret.replace(/(.{4})(?=.)/g, "$1 ");

/** Relie Mizan à une application de codes, puis vérifie avec un premier code. */
export function AppCodeForm({ secret, error, submitting, onEdit, onSubmit, onBack, onOpenApp }: Props) {
  const [code, setCode] = useState("");
  return (
    <FormScreen
      title="Ajoutez Mizan à votre application de codes"
      subtitle="Puis entrez ici le code à 6 chiffres qu’elle affiche."
      onBack={onBack}
      footer={<Button label="Vérifier" loading={submitting} onPress={() => onSubmit(code)} />}
    >
      <Button variant="soft" label="Ouvrir mon application" onPress={onOpenApp} />
      <CodeField
        label="Code de l’application"
        value={code}
        error={error}
        onChange={(next) => {
          setCode(next);
          onEdit();
        }}
        onComplete={onSubmit}
      />
      <View style={styles.key}>
        <Text style={styles.label}>Ou entrez cette clé à la main. Appuyez longtemps pour la copier.</Text>
        <Text selectable style={styles.secret}>
          {inGroups(secret)}
        </Text>
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  key: { ...block, gap: space.sm, backgroundColor: colors.mist },
  label: { ...type.small, color: colors.muted },
  secret: { ...type.title3, color: colors.ink },
});
