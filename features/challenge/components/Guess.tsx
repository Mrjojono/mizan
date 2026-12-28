import { StyleSheet, Text, View } from "react-native";
import { Basket, Bill } from "@/components/brand";
import { currentMonth, inMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { Enter, haptic, PressableScale } from "@/motion";
import { space, touchTarget } from "@/theme";
import { BILLS, type Question } from "../questions";
import { styles as texts } from "./texts";

type GuessQuestion = Extract<Question, { kind: "guess" }>;
const bills = Array.from({ length: BILLS }, (_, i) => i + 1);
const billsText = (count: number) => `${count}\u00A0billet${count > 1 ? "s" : ""}`;

export const guessTitle = ({ subject }: GuessQuestion) => `Sur 10 billets dépensés, combien partent dans ${subject} ?`;

/** Toucher le 4e billet en choisit quatre. Le toucher encore en retire un. */
export function GuessAsk({ question, value, onChange }: { question: GuessQuestion; value: number; onChange: (value: number) => void }) {
  return (
    <>
      <Text accessibilityRole="header" style={texts.title}>{guessTitle(question)}</Text>
      <Text style={texts.text}>Touchez les billets. Fiez-vous à votre instinct.</Text>
      <View style={styles.grid}>
        {bills.map((bill) => (
          <PressableScale
            key={bill}
            to={0.92}
            accessibilityLabel={billsText(bill)}
            accessibilityState={{ selected: bill <= value }}
            onPress={() => {
              haptic.drop();
              onChange(bill === value ? bill - 1 : bill);
            }}
            style={styles.bill}
          >
            <Bill on={bill <= value} />
          </PressableScale>
        ))}
      </View>
      <View style={styles.sum}>
        <Basket size={110} />
        <View accessible accessibilityLiveRegion="polite">
          <Text style={texts.number}>{billsText(value)}</Text>
          <Text style={texts.text}>à votre avis</Text>
        </View>
      </View>
    </>
  );
}

export function GuessAnswer({ question, given }: { question: GuessQuestion; given: number }) {
  const { answer, amount, total, subject } = question;
  return (
    <>
      <View style={texts.card}>
        <Text style={texts.text}>Vous avez dit {given}. La réponse est</Text>
        <Text style={texts.number}>{billsText(answer)} sur 10</Text>
        <View style={styles.grid}>
          {bills.map((bill) => (
            <Enter key={bill} index={bill} style={styles.small}>
              <Bill on={bill <= answer} />
            </Enter>
          ))}
        </View>
      </View>
      <Text style={texts.text}>
        {inMonth(currentMonth().month)}, {formatFcfa(amount)} pour {subject}, sur {formatFcfa(total)} dépensés.
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", rowGap: space.md, columnGap: "4%" },
  bill: { width: "22%", minHeight: touchTarget, justifyContent: "center" },
  small: { width: "16.8%" },
  sum: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: space.lg },
});
