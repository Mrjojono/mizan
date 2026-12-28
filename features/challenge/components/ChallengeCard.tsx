import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Basket, Bill } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { block, colors, space, type } from "@/theme";
import { useCowries } from "../cowrieStore";
import { useChallengeQuestions } from "../hooks/useChallengeQuestions";
import { guessTitle } from "./Guess";

const SHOWN = [0, 1, 2, 3, 4];

/** Invitation au défi : la première question du jour, déjà posée. Disparaît une fois le défi joué. */
export function ChallengeCard() {
  const router = useRouter();
  const { finished } = useCowries();
  const { questions, isLoading } = useChallengeQuestions();
  if (finished || isLoading) return null;

  const [first] = questions;
  const title = first.kind === "guess" ? guessTitle(first) : "Connaissez-vous vraiment votre argent ?";
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.title}>{title}</Text>
        <Basket size={84} />
      </View>
      <View style={styles.bills}>
        {SHOWN.map((bill) => (
          <View key={bill} style={styles.bill}>
            <Bill on={bill < 2} />
          </View>
        ))}
      </View>
      <Button label="Deviner" onPress={() => router.push("/challenge")} />
      <Text style={styles.text}>{questions.length} questions, une minute, un cauri par bonne réponse.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { ...block, gap: space.md, backgroundColor: colors.saffron },
  head: { flexDirection: "row", alignItems: "flex-end", gap: space.sm },
  title: { ...type.title2, flex: 1, color: colors.ink },
  bills: { flexDirection: "row", gap: space.sm },
  bill: { flex: 1 },
  text: { ...type.small, color: colors.ink },
});
