import { StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { colors, space, type } from "@/theme";

/** Rien au début : le message n'apparaît que si l'attente dure. */
export function SlowHint() {
  return (
    <Animated.Text entering={FadeIn.duration(450).delay(3000)} style={styles.text}>
      Un instant, la connexion est lente…
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  text: { ...type.body, position: "absolute", bottom: space.xxl * 2, color: colors.ink },
});
