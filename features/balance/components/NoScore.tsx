import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { EmptyBalance } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { LoadFailed } from "@/components/ui/LoadFailed";
import { isFailure } from "@/lib/errors";
import { colors, space, type } from "@/theme";

/** Pas de score : rien à noter encore, ou le serveur n'a pas répondu. */
export function NoScore({ error, onRetry }: { error: unknown; onRetry: () => Promise<unknown> }) {
  const router = useRouter();
  if (isFailure(error)) return <LoadFailed title="Votre score n’a pas pu être chargé" onRetry={onRetry} />;
  return (
    <View style={styles.block}>
      <EmptyBalance />
      <Text style={styles.text}>
        Votre score arrive après quelques opérations lues dans vos SMS bancaires.
      </Text>
      <Button variant="soft" label="Choisir ce que Mizan lit" onPress={() => router.push("/sms/settings")} />
    </View>
  );
}

const styles = StyleSheet.create({
  block: { alignItems: "center", gap: space.lg, paddingVertical: space.lg },
  text: { ...type.body, textAlign: "center", color: colors.muted },
});
