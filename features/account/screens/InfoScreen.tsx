import { CreditCard, Mail, Phone, UserRound } from "lucide-react-native";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { useAuth } from "@/features/auth/session";

/** Identité connue de la banque, ou donnée à l'inscription sans numéro de compte. Le serveur ne permet pas de la modifier ici. */
export function InfoScreen() {
  const { user } = useAuth();
  const rows = [
    { Icon: UserRound, title: "Nom", text: user?.name },
    { Icon: Mail, title: "Adresse email", text: user?.email },
    { Icon: Phone, title: "Téléphone", text: user?.phone },
    { Icon: CreditCard, title: "Numéro client", text: user?.bankCustomerId ? `•••• ${user.bankCustomerId.slice(-4)}` : undefined },
  ];
  return (
    <FormScreen title="Mes informations" subtitle={`Pour les modifier, ${user?.bankCustomerId ? "passez par votre banque" : "contactez le service client"}.`} footer={null}>
      {rows.map(({ Icon, title, text }) =>
        text ? <ListRow key={title} icon={(p) => <Icon {...p} />} title={title} text={text} /> : null,
      )}
    </FormScreen>
  );
}
