import { StyleSheet, Text, View } from "react-native";
import { AnimatedBalance, tiltFromAmounts, Weight } from "@/components/brand";
import { categoryOf } from "@/components/money/categories";
import { formatFcfa } from "@/lib/money";
import { PressableScale } from "@/motion";
import { colors, radius, space, type } from "@/theme";
import { heavierSide, type Question, type Side } from "../questions";
import { styles as texts } from "./texts";

type DuelQuestion = Extract<Question, { kind: "duel" }>;
const nameOf = (side: Side) => side.name || categoryOf(side.category).label;

export function DuelAsk({ question, onChoose }: { question: DuelQuestion; onChoose: (side: number) => void }) {
  return (
    <>
      <Text accessibilityRole="header" style={texts.title}>
        {question.yearly ? "Lequel vous coûte le plus en un an ?" : "Où avez-vous dépensé le plus ce mois-ci ?"}
      </Text>
      {question.sides.map((side, index) => {
        const { Icon } = categoryOf(side.category);
        return (
          <PressableScale key={nameOf(side)} to={0.985} accessibilityLabel={nameOf(side)} onPress={() => onChoose(index)} style={styles.side}>
            <View style={styles.icon}>
              <Icon size={36} color={colors.ink} />
            </View>
            <Text style={styles.name}>{nameOf(side)}</Text>
          </PressableScale>
        );
      })}
    </>
  );
}

/** Les deux montants sur la balance : le plus lourd descend. */
export function DuelAnswer({ question }: { question: DuelQuestion }) {
  const [left, right] = question.sides;
  const heavier = question.sides[heavierSide(question.sides)];
  const gap = Math.abs(left.amount - right.amount);
  return (
    <>
      <View style={styles.visual}>
        <AnimatedBalance
          size={290}
          tilt={tiltFromAmounts(left.amount, right.amount)}
          left={<Weight size={92} />}
          right={<Weight size={92} />}
          rightColor={colors.white}
          label={`${nameOf(heavier)} pèse plus lourd`}
        />
      </View>
      <View style={styles.amounts}>
        {question.sides.map((side) => (
          <View key={nameOf(side)} accessible style={styles.amount}>
            <Text style={texts.text}>{nameOf(side)}</Text>
            <Text style={styles.name}>{formatFcfa(side.amount)}</Text>
          </View>
        ))}
      </View>
      <Text style={texts.text}>
        {nameOf(heavier)} pèse {formatFcfa(gap)} de plus {question.yearly ? "sur un an" : "ce mois-ci"}.
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  side: {
    flexGrow: 1,
    minHeight: 130,
    flexDirection: "row",
    alignItems: "center",
    gap: space.lg,
    padding: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
  },
  icon: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.saffron,
  },
  name: { ...type.title2, flexShrink: 1, color: colors.ink },
  visual: { alignItems: "center" },
  amounts: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: space.md },
  amount: { flexShrink: 1 },
});
