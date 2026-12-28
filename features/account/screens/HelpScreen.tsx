import { useState } from "react";
import { Linking } from "react-native";
import { Mail, Phone } from "lucide-react-native";
import { FieldError } from "@/components/ui/FieldError";
import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { NoteCard } from "@/components/ui/NoteCard";
import { Section } from "@/components/ui/Section";
import { support } from "@/config/support";
import { AnswerRow } from "../components/AnswerRow";
import { ANSWERS } from "../content";

/** Aide. On écrit avec sa propre messagerie : l'app n'a pas de service pour envoyer un message. */
export function HelpScreen() {
  const [failed, setFailed] = useState("");
  const open = (url: string, value: string) =>
    Linking.openURL(url).catch(() => setFailed(`Ce téléphone ne peut pas l’ouvrir. Notez-le : ${value}`));

  return (
    <FormScreen title="Comment pouvons-nous aider ?" footer={null}>
      <Section title="Questions fréquentes">
        {ANSWERS.map((item) => (
          <AnswerRow key={item.question} {...item} />
        ))}
      </Section>
      <Section title="Nous joindre">
        {support.phone ? (
          <ListRow
            icon={(p) => <Phone {...p} />}
            title="Appeler le service client"
            text={support.phone}
            onPress={() => void open(`tel:${support.phone.replace(/\s/g, "")}`, support.phone)}
          />
        ) : null}
        {support.email ? (
          <ListRow
            icon={(p) => <Mail {...p} />}
            title="Écrire un email"
            text={support.email}
            onPress={() => void open(`mailto:${support.email}?subject=${encodeURIComponent("Aide Mizan")}`, support.email)}
          />
        ) : null}
        {failed ? <FieldError message={failed} /> : null}
      </Section>
      <NoteCard title="Personne ne vous le demandera" text="Ne donnez jamais votre mot de passe ni un code reçu par SMS, même au service client." />
    </FormScreen>
  );
}
