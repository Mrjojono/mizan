import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { EmptyBalance } from "@/components/brand";
import { colors, space, type } from "@/theme";
import { Button } from "./Button";

/** Le serveur n'a pas pu répondre. À ne jamais confondre avec « il n'y a rien ». */
export function LoadFailed({ title, onRetry }: { title: string; onRetry: () => Promise<unknown> }) {
  const [retrying, setRetrying] = useState(false);
  const retry = async () => {
    setRetrying(true);
    await onRetry();
    setRetrying(false);
  };

  return (
    <View style={styles.block}>
      <EmptyBalance />
      <View style={styles.texts}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.text}>Rien n’est perdu. Réessayez dans un instant.</Text>
      </View>
      <Button variant="soft" label="Réessayer" loading={retrying} onPress={() => void retry()} />
    </View>
  );
}

const styles = StyleSheet.create({
  block: { alignItems: "center", gap: space.lg, paddingVertical: space.lg },
  texts: { gap: space.sm },
  title: { ...type.title2, textAlign: "center", color: colors.ink },
  text: { ...type.body, textAlign: "center", color: colors.muted },
});
