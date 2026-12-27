import { ActivityIndicator } from "react-native";
import { Bell } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { FormScreen } from "@/components/ui/FormScreen";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { usePreferences, useUpdatePreferences } from "@/queries/usePreferences";
import { colors } from "@/theme";
import { KINDS } from "../types";

/** Chaque interrupteur est enregistré tout de suite, et revient en arrière si le serveur refuse. */
export function PreferencesScreen() {
  const { data, isLoading, refetch } = usePreferences();
  const { mutate, isError } = useUpdatePreferences();

  return (
    <FormScreen
      title="De quoi voulez-vous être prévenu ?"
      subtitle="Mizan n’écrit que quand il y a quelque chose à faire."
      footer={null}
    >
      {isLoading ? <ActivityIndicator size="large" color={colors.ink} /> : null}
      {!isLoading && !data ? (
        <>
          <FieldError message="Vos réglages n’ont pas pu être chargés." />
          <Button variant="soft" label="Réessayer" onPress={() => void refetch()} />
        </>
      ) : null}
      {data ? (
        <SwitchRow
          icon={(p) => <Bell {...p} />}
          title="Notifications sur ce téléphone"
          text={data.pushEnabled ? "Activées" : "Tout est coupé"}
          value={data.pushEnabled}
          onChange={(pushEnabled) => mutate({ pushEnabled })}
        />
      ) : null}
      {isError ? <FieldError message="Ce réglage n’a pas été enregistré. Réessayez." /> : null}
      {data?.pushEnabled
        ? Object.entries(KINDS).map(([key, { Icon, title, text }]) => (
            <SwitchRow
              key={key}
              icon={(p) => <Icon {...p} />}
              title={title}
              text={text}
              value={data.types[key] ?? true}
              onChange={(on) => mutate({ types: { [key]: on } })}
            />
          ))
        : null}
    </FormScreen>
  );
}
