import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Cowrie, CowrieEmpty } from "@/components/brand";
import { ListRow } from "@/components/ui/ListRow";
import { capitalize, countOf } from "@/lib/words";
import { touchTarget } from "@/theme";
import { NECKLACE, useCowries } from "../cowrieStore";

/** Les cauris déjà gagnés. Ouvre le collier. */
export function CowrieRow() {
  const router = useRouter();
  const { total, inNecklace, finished } = useCowries();
  const left = NECKLACE - inNecklace;
  const title = total > 0 ? `${capitalize(countOf(total, "cauri"))} gagné${total > 1 ? "s" : ""}` : "Votre collier est vide";
  const text = finished
    ? "Défi du jour terminé. De nouvelles questions demain."
    : left === 0
      ? "Le collier est complet."
      : `Encore ${countOf(left, "cauri")} pour finir le collier.`;

  const Shell = total > 0 ? Cowrie : CowrieEmpty;

  return (
    <ListRow
      mark={
        <View style={styles.shell}>
          <Shell size={32} />
        </View>
      }
      title={title}
      text={text}
      onPress={() => router.push("/challenge/necklace")}
    />
  );
}

const styles = StyleSheet.create({ shell: { width: touchTarget, alignItems: "center" } });
