import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Mark } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/features/auth/session";
import { Enter } from "@/motion";
import { space } from "@/theme";
import { unlock, useLock } from "../lockStore";
import { styles } from "./LockScreen.styles";

const OPEN_WITH = {
  finger: "Ouvrir avec mon empreinte",
  face: "Ouvrir avec mon visage",
  code: "Ouvrir avec le code du téléphone",
};

/** Même décor que l'ouverture de l'app : le M, un bonjour, une action. Se reconnecter ouvre aussi. */
export function LockScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const kind = useLock((s) => s.kind);
  const [refused, setRefused] = useState(false);
  const firstName = user?.name?.split(" ")[0];

  const open = async () => setRefused(!(await unlock()));
  useEffect(() => {
    void unlock().then((ok) => setRefused(!ok));
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom + space.md }]}>
      <StatusBar style="dark" />
      <View style={styles.body}>
        <Mark size={168} />
        <Enter index={2}>
          <Text accessibilityRole="header" style={styles.title}>
            {firstName ? `Bonjour ${firstName}` : "Bonjour"}
          </Text>
          <Text style={styles.text}>{refused ? "Mizan est resté fermé. Réessayez quand vous voulez." : "Vos chiffres vous attendent."}</Text>
        </Enter>
      </View>
      <View style={styles.footer}>
        <Button label={OPEN_WITH[kind ?? "code"]} onPress={() => void open()} />
        <Button variant="link" label="Utiliser mon mot de passe" onPress={() => void logout()} />
      </View>
    </View>
  );
}
