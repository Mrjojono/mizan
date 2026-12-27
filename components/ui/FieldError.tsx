import { Text } from "react-native";
import { TriangleAlert } from "lucide-react-native";
import Animated from "react-native-reanimated";
import { enterFade } from "@/motion";
import { colors } from "@/theme";
import { styles } from "./FieldError.styles";

/** Erreur sous un champ, lue tout de suite par le lecteur d'écran. */
export function FieldError({ message }: { message: string }) {
  return (
    <Animated.View entering={enterFade()} accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.row}>
      <TriangleAlert size={18} color={colors.danger} style={styles.icon} />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}
