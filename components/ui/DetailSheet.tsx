import { StyleSheet, Text, View } from "react-native";
import { useKept } from "@/hooks/useKept";
import { colors, space, type } from "@/theme";
import { Button } from "./Button";
import { Sheet } from "./Sheet";

type Action = { label: string; onPress: () => void };

export type Detail = {
  title: string;
  text?: string;
  /** Montant déjà écrit, en grand. */
  amount?: string;
  rows: { label: string; value: string }[];
  action?: Action;
  /** Second choix, plus discret. */
  secondary?: Action;
};

/** Détail d'une ligne, sans quitter l'écran. null : fermée. */
export function DetailSheet({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  const shown = useKept(detail);
  const run = (action: Action) => () => {
    onClose();
    action.onPress();
  };
  return (
    <Sheet visible={detail !== null} onClose={onClose} title={shown?.title ?? ""} text={shown?.text}>
      {shown?.amount ? <Text style={styles.amount}>{shown.amount}</Text> : null}
      {shown?.rows.map(({ label, value }) => (
        <View key={label} accessible style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
      {shown?.action ? (
        <View style={styles.action}>
          <Button label={shown.action.label} onPress={run(shown.action)} />
          {shown.secondary ? <Button variant="soft" label={shown.secondary.label} onPress={run(shown.secondary)} /> : null}
        </View>
      ) : null}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  amount: { ...type.amount, color: colors.ink },
  row: { flexDirection: "row", justifyContent: "space-between", gap: space.md, paddingVertical: space.sm },
  label: { ...type.body, flexShrink: 1, color: colors.muted },
  value: { ...type.bodyBold, color: colors.ink },
  action: { gap: space.sm, paddingTop: space.md },
});
