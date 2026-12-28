import { StyleSheet, Text, View } from "react-native";
import { useKept } from "@/hooks/useKept";
import { colors, space, type } from "@/theme";
import { Button } from "./Button";
import { Sheet } from "./Sheet";

export type Detail = {
  title: string;
  text?: string;
  /** Montant déjà écrit, en grand. */
  amount?: string;
  rows: { label: string; value: string }[];
  action?: { label: string; onPress: () => void };
};

/** Détail d'une ligne, sans quitter l'écran. null : fermée. */
export function DetailSheet({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  const shown = useKept(detail);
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
          <Button
            label={shown.action.label}
            onPress={() => {
              onClose();
              shown.action?.onPress();
            }}
          />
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
  action: { paddingTop: space.md },
});
