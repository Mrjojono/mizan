import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import Animated from "react-native-reanimated";
import { Button } from "@/components/ui/Button";
import { enterFade, PressableRow } from "@/motion";
import { colors, space, touchTarget, type } from "@/theme";
import type { Answer } from "../content";

/** Une question qui s'ouvre sur place. */
export function AnswerRow({ question, answer, action }: Answer) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const Icon = open ? ChevronUp : ChevronDown;
  return (
    <View>
      <PressableRow accessibilityLabel={question} accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={styles.row}>
        <Text style={styles.question}>{question}</Text>
        <Icon size={20} color={colors.ink} />
      </PressableRow>
      {open ? (
        <Animated.View entering={enterFade()} style={styles.answer}>
          <Text style={styles.text}>{answer}</Text>
          {action ? <Button variant="soft" label={action.label} onPress={() => router.push(action.to)} /> : null}
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md, minHeight: touchTarget },
  question: { ...type.bodyBold, flex: 1, color: colors.ink },
  answer: { gap: space.md, paddingBottom: space.md },
  text: { ...type.body, color: colors.muted },
});
