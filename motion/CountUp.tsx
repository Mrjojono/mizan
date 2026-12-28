import { useEffect } from "react";
import { StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle } from "react-native";
import Animated, { useAnimatedProps, useSharedValue, withTiming } from "react-native-reanimated";
import { formatFcfa, groupDigits } from "@/lib/money";
import { duration, easing } from "./tokens";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

type Props = {
  value: number;
  style?: StyleProp<TextStyle>;
  from?: number;
  /** Nombre seul, sans « F » : un score, un pourcentage. */
  plain?: boolean;
  /** Collé au nombre, par exemple « % ». */
  suffix?: string;
};

/** Montant ou nombre qui défile sur le thread UI. Un seul par écran : le chiffre principal. */
export function CountUp({ value, style, from = 0, plain = false, suffix = "" }: Props) {
  const current = useSharedValue(from);
  const final = (plain ? groupDigits(value) : formatFcfa(value)) + suffix;

  useEffect(() => {
    current.set(withTiming(value, { duration: duration.data, easing: easing.enter }));
  }, [current, value]);

  const animatedProps = useAnimatedProps(() => {
    const text = (plain ? groupDigits(current.get()) : formatFcfa(current.get())) + suffix;
    return { text, defaultValue: text } as object;
  });

  return (
    <View accessible accessibilityRole="text" accessibilityLabel={final}>
      {/* Réserve la largeur finale : rien ne bouge autour pendant le défilement. */}
      <Text style={[style, styles.ghost]}>{final}</Text>
      <AnimatedTextInput
        editable={false}
        pointerEvents="none"
        underlineColorAndroid="transparent"
        animatedProps={animatedProps}
        style={[style, styles.input]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ghost: { opacity: 0 },
  input: { ...StyleSheet.absoluteFillObject, padding: 0, margin: 0, includeFontPadding: false },
});
