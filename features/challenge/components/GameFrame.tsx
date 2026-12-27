import { useEffect, type ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { X } from "lucide-react-native";
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Cowrie, CowrieSlot } from "@/components/brand";
import { IconButton } from "@/components/ui/IconButton";
import { duration, easing, enterFade } from "@/motion";
import { colors, space } from "@/theme";
import { styles } from "./GameFrame.styles";

type Props = {
  /** Change à chaque étape : le contenu fond, la couleur glisse. */
  step: string;
  background: string;
  index: number;
  results: boolean[];
  total: number;
  children: ReactNode;
  footer?: ReactNode;
};

/** Cadre du jeu. La couleur passe doucement d'une étape à l'autre, jamais d'un coup. */
export function GameFrame({ step, background, index, results, total, children, footer }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const from = useSharedValue(background);
  const to = useSharedValue(background);
  const mix = useSharedValue(1);

  useEffect(() => {
    if (to.get() === background) return;
    from.set(to.get());
    to.set(background);
    mix.set(0);
    mix.set(withTiming(1, { duration: duration.scene, easing: easing.soft }));
  }, [background, from, mix, to]);

  const tint = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(mix.get(), [0, 1], [from.get(), to.get()]),
  }));

  return (
    <Animated.View style={[styles.screen, { paddingTop: insets.top + space.md }, tint]}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <IconButton onTint label="Quitter le jeu" onPress={() => router.back()}>
          <X size={22} color={colors.ink} />
        </IconButton>
        <View accessible accessibilityLabel={`${results.filter(Boolean).length} cauris gagnés`} style={styles.shells}>
          {Array.from({ length: total }, (_, i) =>
            results[i] ? <Cowrie key={i} size={22} /> : <CowrieSlot key={i} size={22} />,
          )}
        </View>
        <Text style={styles.count}>
          {index + 1} sur {total}
        </Text>
      </View>
      <Animated.View key={step} entering={enterFade()} style={styles.body}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
        <View style={[styles.footer, { paddingBottom: insets.bottom + space.md }]}>{footer}</View>
      </Animated.View>
    </Animated.View>
  );
}
