import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { colors, space, type } from "@/theme";
import { PRIVACY } from "../content";

export function PrivacyScreen() {
  const router = useRouter();
  return (
    <FormScreen
      title="Vos données, en clair"
      footer={<Button variant="soft" label="Choisir ce que Mizan lit" onPress={() => router.push("/sms/settings")} />}
    >
      {PRIVACY.map(({ title, text }) => (
        <View key={title} style={styles.block}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.text}>{text}</Text>
        </View>
      ))}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  block: { gap: space.xs },
  title: { ...type.title3, color: colors.ink },
  text: { ...type.body, color: colors.ink },
});
