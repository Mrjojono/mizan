import { StyleSheet, Text, View } from "react-native";
import { Check, X } from "lucide-react-native";
import { PressableScale } from "@/motion";
import { colors, radius, space, type } from "@/theme";
import type { Question } from "../questions";
import { styles as texts } from "./texts";

type TruthQuestion = Extract<Question, { kind: "truth" }>;

export function TruthAsk({ question, onChoose }: { question: TruthQuestion; onChoose: (value: boolean) => void }) {
  return (
    <View style={styles.page}>
      <View style={styles.statement}>
        <Text style={texts.strong}>Vrai ou faux ?</Text>
        <Text accessibilityRole="header" style={styles.big}>{question.statement}</Text>
      </View>
      <View style={styles.choices}>
        {[true, false].map((value) => {
          const Icon = value ? Check : X;
          return (
            <PressableScale key={String(value)} accessibilityLabel={value ? "Vrai" : "Faux"} onPress={() => onChoose(value)} style={styles.choice}>
              <Icon size={32} strokeWidth={3} color={colors.ink} />
              <Text style={styles.label}>{value ? "Vrai" : "Faux"}</Text>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

export const TruthAnswer = ({ question }: { question: TruthQuestion }) => (
  <View style={texts.card}>
    <Text style={styles.label}>{question.title}</Text>
    <Text style={texts.text}>{question.why}</Text>
  </View>
);

const styles = StyleSheet.create({
  page: { flex: 1, gap: space.xl },
  statement: { flex: 1, justifyContent: "center", gap: space.md },
  big: { ...type.title1, fontSize: 38, lineHeight: 43, color: colors.ink },
  choices: { flexDirection: "row", gap: space.md },
  choice: {
    flex: 1,
    minHeight: 120,
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
  },
  label: { ...type.title2, color: colors.ink },
});
