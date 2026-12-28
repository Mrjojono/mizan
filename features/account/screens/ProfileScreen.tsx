import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Bell, CircleHelp, Info, Landmark, Lock, MessageSquareText, UserRound, type LucideIcon } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { Sheet } from "@/components/ui/Sheet";
import { useAuth } from "@/features/auth/session";
import { useSources } from "@/features/sources/sourcesStore";
import { initialsOf } from "@/lib/words";
import { useMfaStatus } from "@/queries/useMfa";
import { styles } from "./ProfileScreen.styles";

type Row = { Icon: LucideIcon; title: string; text: string; to: Href; attention?: boolean };

const LINK_BANK: Row = { Icon: Landmark, title: "Compte bancaire", text: "Relier mon compte", to: "/bank" };

const smsText = (bank: boolean, mobileMoney: boolean) => {
  if (bank && mobileMoney) return "Banque et mobile money";
  if (bank) return "Banque seulement";
  return mobileMoney ? "Mobile money seulement" : "Coupée";
};

export function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { sms } = useSources();
  const { data: twoStep } = useMfaStatus();
  const [leaving, setLeaving] = useState(false);
  const [closing, setClosing] = useState(false);
  const name = user?.name ?? user?.username ?? user?.email ?? "";

  const sections: { title: string; rows: Row[] }[] = [
    {
      title: "Mes données",
      rows: [
        { Icon: MessageSquareText, title: "Lecture des SMS", text: smsText(sms.bank.on, sms.mobileMoney.on), to: "/sms/settings" },
        ...(user?.bankCustomerId ? [] : [LINK_BANK]),
        { Icon: UserRound, title: "Mes informations", text: user?.email ?? "Nom, email, téléphone", to: "/informations" },
      ],
    },
    {
      title: "Réglages",
      rows: [
        { Icon: Bell, title: "Notifications", text: "Choisir ce qui vous prévient", to: "/notification-prefs" },
        twoStep?.enabled === false
          ? { Icon: Lock, title: "Sécurité", text: "Double vérification à activer", to: "/securite", attention: true }
          : { Icon: Lock, title: "Sécurité", text: "Mot de passe et verrouillage", to: "/securite" },
      ],
    },
    {
      title: "Besoin d’aide",
      rows: [
        { Icon: CircleHelp, title: "Aide", text: "Questions et contact", to: "/aide" },
        { Icon: Info, title: "À propos de Mizan", text: "Version et confidentialité", to: "/a-propos" },
      ],
    },
  ];

  const leave = async () => {
    setClosing(true);
    await logout(); // SessionGuard ramène à la connexion.
  };

  return (
    <FormScreen title={name} footer={null} visual={
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initialsOf(name)}</Text>
      </View>
    }>
      {sections.map(({ title, rows }) => (
        <Section key={title} title={title}>
          {rows.map(({ Icon, attention, to, ...row }) => (
            <ListRow key={row.title} {...row} icon={(p) => <Icon {...p} />} tone={attention ? "spent" : "neutral"} onPress={() => router.push(to)} />
          ))}
        </Section>
      ))}
      <Button variant="link" label="Me déconnecter" onPress={() => setLeaving(true)} />
      <Sheet
        visible={leaving}
        onClose={() => setLeaving(false)}
        title="Vous déconnecter ?"
        text="Vos chiffres restent enregistrés. Vous ne recevrez plus d’alerte sur ce téléphone."
      >
        <Button variant="danger" label="Me déconnecter" loading={closing} onPress={() => void leave()} />
        <Button variant="soft" label="Rester connecté" disabled={closing} onPress={() => setLeaving(false)} />
      </Sheet>
    </FormScreen>
  );
}
