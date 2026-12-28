import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Landmark, Smartphone } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { BlockedHint } from "../components/BlockedHint";
import { useSmsAccess } from "../hooks/useSmsAccess";
import { useSyncNow } from "../hooks/useAutoSync";
import { canReadSms } from "../sms/reader";
import type { SmsSource } from "../sms/senders";
import { updateSms, useSources, type SmsState } from "../sourcesStore";
import { styles } from "./sources.styles";

const analysed = ({ on, sent }: SmsState) => {
  if (sent === 0) return on ? "Aucun message pour l’instant" : "Coupé";
  const count = `${sent} message${sent > 1 ? "s" : ""} analysé${sent > 1 ? "s" : ""}`;
  return on ? count : `Coupé, ${count}`;
};

export function SmsSettingsScreen() {
  const router = useRouter();
  const { sms, manual } = useSources();
  const { permission, allow } = useSmsAccess();
  const syncNow = useSyncNow();

  const change = async (source: SmsSource, on: boolean) => {
    if (!on) return updateSms(source, { on: false });
    if (await allow([source])) await syncNow();
  };

  return (
    <FormScreen
      title="Vous décidez de ce que Mizan lit"
      subtitle={canReadSms ? "Seuls les messages de ces expéditeurs sont analysés." : "iPhone ne laisse aucune app lire les SMS. Mizan utilise vos montants."}
      footer={
        <Button
          variant="soft"
          label={manual ? "Corriger mes montants" : "Saisir mes montants"}
          onPress={() => router.push("/sms/amounts")}
        />
      }
    >
      {canReadSms ? (
        <View style={styles.points}>
          <SwitchRow
            icon={(p) => <Landmark {...p} />}
            title="Ma banque"
            text={analysed(sms.bank)}
            value={sms.bank.on}
            onChange={(on) => change("bank", on)}
          />
          <SwitchRow
            icon={(p) => <Smartphone {...p} />}
            title="Mobile money"
            text={analysed(sms.mobileMoney)}
            value={sms.mobileMoney.on}
            onChange={(on) => change("mobileMoney", on)}
          />
        </View>
      ) : null}
      <BlockedHint permission={permission} />
      <View style={styles.note}>
        <Text style={styles.noteTitle}>Jamais envoyés</Text>
        <Text style={styles.noteText}>Vos conversations et vos codes de sécurité. Ils restent dans votre téléphone.</Text>
      </View>
    </FormScreen>
  );
}
