import { Text } from "react-native";
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import { styles } from "./SlideText.styles";

type Props = {
  title: string;
  text: string;
  page: number;
  width: number;
  top: number;
  /** Défilement réel, pour retenir le texte ; `progress` est sa version adoucie, pour le fondu. */
  position: SharedValue<number>;
  progress: SharedValue<number>;
};

/** Le texte fond en bougeant à peine : la page glisse, lui reste presque en place. */
export function SlideText({ title, text, page, width, top, position, progress }: Props) {
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(progress.get() - page), [0, 0.45], [1, 0], "clamp"),
    transform: [{ translateX: (position.get() - page) * width * 0.88 }],
  }));

  return (
    <Animated.View style={[styles.page, { width, paddingTop: top }, style]}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.text}>{text}</Text>
    </Animated.View>
  );
}
