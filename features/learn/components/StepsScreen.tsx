import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { X } from "lucide-react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconButton } from "@/components/ui/IconButton";
import { enterFade } from "@/motion";
import { colors, space } from "@/theme";
import { styles } from "./StepsScreen.styles";

type Props = { index: number; total: number; children: ReactNode; footer: ReactNode };

/** Page d'une leçon ou d'un quiz : où on en est, le contenu, une action. */
export function StepsScreen({ index, total, children, footer }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + space.md }]}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <IconButton filled label="Fermer" onPress={() => router.back()}>
          <X size={22} color={colors.ink} />
        </IconButton>
        <View accessible accessibilityRole="progressbar" accessibilityLabel={`Page ${index + 1} sur ${total}`} style={styles.steps}>
          {Array.from({ length: total }, (_, i) => (
            <View key={i} style={[styles.step, i <= index && styles.stepOn]} />
          ))}
        </View>
      </View>
      <Animated.View key={index} entering={enterFade()} style={styles.body}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </Animated.View>
      <View style={[styles.footer, { paddingBottom: insets.bottom + space.md }]}>{footer}</View>
    </View>
  );
}
