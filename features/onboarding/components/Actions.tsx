import { View } from "react-native";
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import { Button } from "@/components/ui/Button";
import { LAST } from "../content";
import { LIFT, styles } from "./Actions.styles";

type Props = {
  progress: SharedValue<number>;
  isLast: boolean;
  onNext: () => void;
  onSignUp: () => void;
  onLogin: () => void;
};

/** Le même bouton reste du début à la fin : il monte pour laisser la place au second. */
export function Actions({ progress, isLast, onNext, onSignUp, onLogin }: Props) {
  const main = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.get(), [LAST - 1, LAST], [0, -LIFT], "clamp") }],
  }));
  const second = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [LAST - 0.4, LAST], [0, 1], "clamp"),
  }));

  return (
    <View style={styles.actions}>
      <Animated.View
        pointerEvents={isLast ? "auto" : "none"}
        accessibilityElementsHidden={!isLast}
        importantForAccessibility={isLast ? "auto" : "no-hide-descendants"}
        style={[styles.action, second]}
      >
        <Button variant="onTint" label="J’ai déjà un compte" onPress={onLogin} />
      </Animated.View>
      <Animated.View style={[styles.action, main]}>
        <Button label={isLast ? "Créer mon compte" : "Continuer"} onPress={isLast ? onSignUp : onNext} />
      </Animated.View>
    </View>
  );
}
