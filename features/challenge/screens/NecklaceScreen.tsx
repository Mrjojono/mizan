import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Necklace } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { capitalize, countOf } from "@/lib/words";
import { block, colors, type } from "@/theme";
import { NECKLACE, useCowries } from "../cowrieStore";
import { shareChallenge } from "../share";

/** Le collier en cours, et ceux déjà finis. */
export function NecklaceScreen() {
  const router = useRouter();
  const { inNecklace, completed, finished } = useCowries();
  const left = NECKLACE - inNecklace;

  return (
    <FormScreen
      title={`${inNecklace} cauri${inNecklace > 1 ? "s" : ""} sur ${NECKLACE}`}
      subtitle={left === 0 ? "Ce collier est complet. Le prochain cauri en commence un autre." : `Encore ${countOf(left, "cauri")} pour le finir.`}
      visual={
        <View style={styles.visual}>
          <Necklace count={inNecklace} total={NECKLACE} />
        </View>
      }
      footer={
        <>
          <Button label={finished ? "Rejouer le défi du jour" : "Jouer le défi du jour"} onPress={() => router.push("/challenge")} />
          <Button variant="soft" label="Défier un proche" onPress={() => void shareChallenge()} />
        </>
      }
    >
      {completed > 0 ? <Text style={styles.strong}>{capitalize(countOf(completed, "collier"))} déjà fini{completed > 1 ? "s" : ""}</Text> : null}
      <Text style={styles.text}>Vos cauris ne se perdent jamais, même si vous faites une pause. Ils restent dans ce téléphone.</Text>
      <Text style={styles.text}>Quand vous défiez un proche, vos montants ne sont pas envoyés.</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  visual: { ...block, alignSelf: "stretch", alignItems: "center", backgroundColor: colors.saffronSoft },
  strong: { ...type.bodyBold, color: colors.ink },
  text: { ...type.body, color: colors.muted },
});
