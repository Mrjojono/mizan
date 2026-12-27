import { useRouter } from "expo-router";
import Constants from "expo-constants";
import { StyleSheet, Text, View } from "react-native";
import { Shield } from "lucide-react-native";
import { Mark } from "@/components/brand";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { colors, type } from "@/theme";

export function AboutScreen() {
  const router = useRouter();
  return (
    <FormScreen
      title="Mizan, la balance"
      visual={
        <View style={styles.mark}>
          <Mark size={104} />
        </View>
      }
      footer={null}
    >
      <Text style={styles.text}>
        En arabe, mizan désigne la balance et l’équilibre. C’est ce que l’app cherche avec vous : que ce qui entre pèse au moins autant que ce qui sort.
      </Text>
      <ListRow
        icon={(p) => <Shield {...p} />}
        title="Confidentialité"
        text="Ce qui part et ce qui reste"
        onPress={() => router.push("/confidentialite")}
      />
      <Text style={styles.version}>Version {Constants.expoConfig?.version ?? "inconnue"}</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  mark: { alignSelf: "flex-start" },
  text: { ...type.body, color: colors.ink },
  version: { ...type.small, color: colors.muted },
});
