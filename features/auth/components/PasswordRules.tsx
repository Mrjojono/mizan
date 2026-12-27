import { Text, View } from "react-native";
import { Check, Minus } from "lucide-react-native";
import { colors } from "@/theme";
import { PASSWORD_RULES } from "../validation";
import { styles } from "./PasswordRules.styles";

/** Les règles se cochent pendant la saisie, pour ne pas les découvrir après l'envoi. */
export function PasswordRules({ password }: { password: string }) {
  return (
    <View style={styles.list}>
      {PASSWORD_RULES.map((rule) => {
        const done = rule.test(password);
        return (
          <View key={rule.label} accessible accessibilityLabel={`${rule.label}, ${done ? "fait" : "à faire"}`} style={styles.row}>
            <View style={[styles.mark, done && styles.markDone]}>
              {done ? <Check size={15} strokeWidth={3} color={colors.lagoonText} /> : <Minus size={15} color={colors.muted} />}
            </View>
            <Text style={[styles.text, done && styles.textDone]}>{rule.label}</Text>
          </View>
        );
      })}
    </View>
  );
}
