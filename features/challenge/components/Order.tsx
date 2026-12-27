import { StyleSheet, Text, View } from "react-native";
import { CreditCard, Hourglass, House, Smartphone, Tag, Users, type LucideIcon } from "lucide-react-native";
import { SavingsBox } from "@/components/brand";
import { RoundIcon } from "@/components/ui/RoundIcon";
import { formatFcfa } from "@/lib/money";
import { haptic, PressableScale } from "@/motion";
import { colors, radius, space, touchTarget, type } from "@/theme";
import type { Step, StepIcon } from "../pool";
import type { Question } from "../questions";
import { styles as texts } from "./texts";

type OrderQuestion = Extract<Question, { kind: "order" }>;
const ICONS: Record<Exclude<StepIcon, "box">, LucideIcon> = {
  house: House, friends: Users, later: Hourglass, credit: CreditCard, price: Tag, phone: Smartphone,
};

function StepPicture({ icon }: { icon: StepIcon }) {
  if (icon === "box") return <SavingsBox size={touchTarget} />;
  const Icon = ICONS[icon];
  return <RoundIcon icon={(p) => <Icon {...p} />} />;
}

function Rank({ value }: { value: number | null }) {
  return (
    <View style={[styles.rank, value !== null && styles.rankOn]}>
      <Text style={styles.rankText}>{value ?? ""}</Text>
    </View>
  );
}

/** Toucher donne le rang suivant ; toucher encore le retire, et ceux d'après avec. */
export function OrderAsk({ question, chosen, onChange }: { question: OrderQuestion; chosen: number[]; onChange: (chosen: number[]) => void }) {
  const touch = (step: number) => {
    haptic.select();
    const rank = chosen.indexOf(step);
    onChange(rank === -1 ? [...chosen, step] : chosen.slice(0, rank));
  };
  return (
    <>
      <Text accessibilityRole="header" style={texts.title}>{question.title}</Text>
      <Text style={texts.text}>Touchez-les du premier au dernier.</Text>
      <View style={styles.list}>
        {question.shown.map((step) => {
          const { label, icon } = question.steps[step];
          const rank = chosen.indexOf(step);
          return (
            <PressableScale
              key={label}
              to={0.985}
              onPress={() => touch(step)}
              accessibilityLabel={rank === -1 ? label : `${label}, en position ${rank + 1}`}
              style={[styles.step, rank !== -1 && styles.stepOn]}
            >
              <StepPicture icon={icon} />
              <Text style={styles.label}>{label}</Text>
              <Rank value={rank === -1 ? null : rank + 1} />
            </PressableScale>
          );
        })}
      </View>
    </>
  );
}

const Line = ({ step, rank }: { step: Step; rank: number }) => (
  <View accessible style={styles.line}>
    <Rank value={rank} />
    <Text style={styles.label}>{step.label}</Text>
    <StepPicture icon={step.icon} />
  </View>
);

export function OrderAnswer({ question }: { question: OrderQuestion }) {
  return (
    <>
      <View style={texts.card}>
        {question.steps.map((step, index) => (
          <Line key={step.label} step={step} rank={index + 1} />
        ))}
      </View>
      <Text style={texts.text}>
        {question.why}
        {question.pay ? ` Pour vous, 10\u00A0% de ce qui est entré ce mois-ci font ${formatFcfa(question.pay / 10)}.` : ""}
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.md },
  step: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    minHeight: 80,
    padding: space.md,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
  },
  stepOn: { borderColor: colors.ink },
  label: { ...type.bodyBold, flex: 1, color: colors.ink },
  rank: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.border,
    borderRadius: radius.full,
  },
  rankOn: { borderStyle: "solid", borderColor: colors.ink, backgroundColor: colors.ink },
  rankText: { ...type.bodyBold, color: colors.white },
  line: { flexDirection: "row", alignItems: "center", gap: space.md },
});
