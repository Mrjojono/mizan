import type { ReactNode } from "react";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";
import { SeenScrollView } from "@/motion/Seen";
import { colors, space } from "@/theme";
import { IconButton } from "./IconButton";
import { styles } from "./FormScreen.styles";

type Props = {
  title: string;
  subtitle?: string;
  /** « Étape 1 sur 3 » */
  step?: string;
  /** À droite du retour, par exemple un lien « Modifier ». */
  action?: ReactNode;
  /** null : pas de retour, par exemple au premier écran d'un parcours. */
  onBack?: (() => void) | null;
  /** Image au-dessus du titre. */
  visual?: ReactNode;
  /** Fond coloré, pour un résultat ou un temps fort. */
  tint?: string;
  children?: ReactNode;
  /** Boutons posés en bas, toujours au-dessus du clavier. */
  footer: ReactNode;
};

/** Écran de saisie : une question, ses champs, une action. */
export function FormScreen({ title, subtitle, step, action, onBack, visual, tint, children, footer }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  const goBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")));

  return (
    // Coupé sans clavier : sinon Android garde un vide sous le bouton après sa fermeture.
    <KeyboardAvoidingView behavior="padding" enabled={keyboardVisible} style={[styles.screen, tint ? { backgroundColor: tint } : null]}>
      <StatusBar style="dark" />
      <View style={[styles.header, { marginTop: insets.top + space.md }]}>
        {onBack === null ? null : (
          <IconButton label="Retour" onPress={goBack} filled>
            <ArrowLeft size={22} color={colors.ink} />
          </IconButton>
        )}
        {step ? <Text style={styles.step}>{step}</Text> : null}
        {action}
      </View>
      <SeenScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {visual ? <View style={styles.visual}>{visual}</View> : null}
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {children}
      </SeenScrollView>
      <View style={[styles.footer, { paddingBottom: space.md + (keyboardVisible ? 0 : insets.bottom) }]}>{footer}</View>
    </KeyboardAvoidingView>
  );
}
