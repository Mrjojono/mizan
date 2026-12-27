import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MessageSquareText, PencilLine, Target } from "lucide-react-native";
import { EmptyBalance } from "@/components/brand";
import { ListRow } from "@/components/ui/ListRow";
import { canReadSms } from "@/features/sources/sms/reader";
import { colors, space, type } from "@/theme";

/** Premier jour : rien à montrer, trois façons de commencer. `reading` : les SMS sont déjà autorisés. */
export function EmptyHome({ reading }: { reading: boolean }) {
  const router = useRouter();
  return (
    <View style={styles.block}>
      <View style={styles.intro}>
        <Text accessibilityRole="header" style={styles.title}>
          Rien à peser pour l’instant
        </Text>
        <Text style={styles.text}>
          {reading
            ? "Votre balance bougera à la prochaine opération reçue par SMS."
            : "Ajoutez une première information, la balance fera le reste."}
        </Text>
      </View>
      <View style={styles.visual}>
        <EmptyBalance />
      </View>
      {canReadSms && !reading ? (
        <ListRow
          tone="good"
          icon={(p) => <MessageSquareText {...p} />}
          title="Autoriser les SMS bancaires"
          text="Mizan calcule tout seul"
          onPress={() => router.push("/sms")}
        />
      ) : null}
      <ListRow
        icon={(p) => <PencilLine {...p} />}
        title="Saisir mes montants"
        text="Trois chiffres suffisent"
        onPress={() => router.push("/sms/amounts")}
      />
      <ListRow
        icon={(p) => <Target {...p} />}
        title="Créer un objectif"
        text="Mettre de côté pour un projet"
        onPress={() => router.push("/objectifs")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: space.lg },
  intro: { gap: space.sm },
  title: { ...type.title1, color: colors.ink },
  text: { ...type.body, color: colors.muted },
  visual: { alignItems: "center" },
});
