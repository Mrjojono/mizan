import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CowrieScatter } from "@/components/brand";
import { Enter } from "@/motion";
import { space } from "@/theme";
import { styles, tones } from "./MomentScreen.styles";

type Props = {
  tone: keyof typeof tones;
  visual: ReactNode;
  title: string;
  text: string;
  footer?: ReactNode;
};

/** Temps fort en plein écran : une image, une phrase, une action. */
export function MomentScreen({ tone, visual, title, text, footer }: Props) {
  const insets = useSafeAreaInsets();
  const t = tones[tone];

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: t.background, paddingTop: insets.top, paddingBottom: insets.bottom + space.md },
      ]}
    >
      <StatusBar style={t.bar} />
      <CowrieScatter color={t.pattern} />
      <View style={styles.body}>
        {visual}
        <Enter index={2}>
          <Text accessibilityRole="header" style={[styles.title, { color: t.text }]}>
            {title}
          </Text>
        </Enter>
        <Enter index={4}>
          <Text style={[styles.text, { color: t.text }]}>{text}</Text>
        </Enter>
      </View>
      <View style={styles.footer}>{footer}</View>
    </View>
  );
}
