import { StyleSheet, Text, View } from "react-native";
import { Check, X } from "lucide-react-native";
import { haptic, PressableScale } from "@/motion";
import { colors, radius, space, touchTarget, type } from "@/theme";

type Props = {
  choices: { id: string; text: string }[];
  chosen: string | null;
  /** Connu seulement après la réponse. Le bon choix est alors montré, même si l'autre est coché. */
  correct?: string | null;
  onChoose: (id: string) => void;
};

/** Réponses possibles. Une coche ou une croix double toujours la couleur. */
export function ChoiceList({ choices, chosen, correct = null, onChoose }: Props) {
  const locked = correct !== null;
  return (
    <View accessibilityRole="radiogroup" style={styles.list}>
      {choices.map(({ id, text }) => {
        const isChosen = id === chosen;
        const right = locked && id === correct;
        const wrong = locked && isChosen && !right;
        return (
          <PressableScale
            key={id}
            to={0.985}
            disabled={locked}
            accessibilityRole="radio"
            accessibilityState={{ checked: isChosen, disabled: locked }}
            accessibilityLabel={right ? `${text}, bonne réponse` : wrong ? `${text}, mauvaise réponse` : text}
            onPress={() => {
              haptic.select();
              onChoose(id);
            }}
            style={[styles.choice, isChosen && styles.chosen, right && styles.right, wrong && styles.wrong]}
          >
            <Text style={styles.text}>{text}</Text>
            {right ? <Check size={22} strokeWidth={3} color={colors.lagoonText} /> : null}
            {wrong ? <X size={22} strokeWidth={3} color={colors.saffronText} /> : null}
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.md },
  choice: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    minHeight: touchTarget + space.md,
    padding: space.md,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.white,
  },
  chosen: { borderColor: colors.ink },
  right: { borderColor: colors.lagoon, backgroundColor: colors.lagoonSoft },
  wrong: { borderColor: colors.saffron, backgroundColor: colors.saffronSoft },
  text: { ...type.bodyBold, flex: 1, color: colors.ink },
});
