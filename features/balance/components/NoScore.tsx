import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { EmptyBalance } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { isNotFound } from "@/lib/errors";
import { colors, space, type } from "@/theme";

/** Pas de score : rien à noter encore, ou le serveur n'a pas répondu. */
export function NoScore({ error }: { error: unknown }) {
  const router = useRouter();
  const failed = !!error && !isNotFound(error);
  return (
    <View style={styles.block}>
      <EmptyBalance />
      <Text style={styles.text}>
        {failed
          ? "Votre score n’a pas pu être chargé. Tirez vers le bas pour réessayer."
          : "Votre score arrive après quelques opérations lues dans vos SMS bancaires."}
      </Text>
      {failed ? null : <Button variant="soft" label="Choisir ce que Mizan lit" onPress={() => router.push("/sms/settings")} />}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { alignItems: "center", gap: space.lg, paddingVertical: space.lg },
  text: { ...type.body, textAlign: "center", color: colors.muted },
});
