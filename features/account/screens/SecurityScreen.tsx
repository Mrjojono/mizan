import { useRouter } from "expo-router";
import { Fingerprint, KeyRound, ShieldCheck } from "lucide-react-native";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { NoteCard } from "@/components/ui/NoteCard";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { setLockEnabled, useLock } from "@/features/lock/lockStore";
import { useMfaStatus } from "@/queries/useMfa";

const LOCK_TITLES = {
  finger: "Ouvrir avec l’empreinte",
  face: "Ouvrir avec le visage",
  code: "Ouvrir avec le code du téléphone",
};
const METHODS = { EMAIL: "Par email", TOTP: "Par application de codes" };

export function SecurityScreen() {
  const router = useRouter();
  const { kind, enabled } = useLock();
  const { data: twoStep, isError } = useMfaStatus();
  const twoStepText = isError
    ? "Impossible à vérifier pour l’instant"
    : !twoStep
      ? "Vérification…"
      : twoStep.enabled
        ? METHODS[twoStep.method ?? "EMAIL"]
        : "Non activée";

  return (
    <FormScreen title="Sécurité" footer={null}>
      {kind ? (
        <SwitchRow
          icon={(p) => <Fingerprint {...p} />}
          title={LOCK_TITLES[kind]}
          text="Demandé à l’ouverture de Mizan"
          value={enabled}
          onChange={(on) => void setLockEnabled(on)}
        />
      ) : (
        <NoteCard
          title="Ce téléphone s’ouvre sans code"
          text="Réglez un code ou une empreinte dans les paramètres du téléphone pour pouvoir verrouiller Mizan."
        />
      )}
      <ListRow
        icon={(p) => <KeyRound {...p} />}
        title="Mot de passe"
        text="Le changer"
        onPress={() => router.push("/change-password")}
      />
      <ListRow
        icon={(p) => <ShieldCheck {...p} />}
        tone={twoStep?.enabled === false ? "spent" : "neutral"}
        title="Double vérification"
        text={twoStepText}
        onPress={() => router.push(twoStep?.enabled ? "/two-step/off" : "/two-step")}
      />
    </FormScreen>
  );
}
