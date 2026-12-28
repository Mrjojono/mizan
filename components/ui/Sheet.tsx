import { useEffect, useRef, type ReactNode } from "react";
import { BackHandler, Keyboard, Text, View } from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  useBottomSheetTimingConfigs,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useIsFocused } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { duration, easing } from "@/motion/tokens";
import { space } from "@/theme";
import { styles } from "./Sheet.styles";

type Props = { visible: boolean; onClose: () => void; title: string; text?: string; children?: ReactNode };

const Backdrop = (props: BottomSheetBackdropProps) => (
  <BottomSheetBackdrop
    {...props}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
    opacity={0.45}
    style={[props.style, styles.backdrop]}
    accessibilityLabel="Fermer"
  />
);

/**
 * Feuille qui monte du bas et suit le doigt. Glisser vers le bas, toucher à côté ou « retour » la ferme
 * sans rien faire. Sa hauteur suit son contenu.
 */
export function Sheet({ visible, onClose, title, text, children }: Props) {
  const sheet = useRef<BottomSheetModal>(null);
  const isOpen = useRef(false);
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const motion = useBottomSheetTimingConfigs({ duration: duration.screen, easing: easing.enter });

  useEffect(() => {
    if (!visible) return;
    const modal = sheet.current;
    Keyboard.dismiss();
    modal?.present();
    isOpen.current = true;
    // Un dismiss() sur une feuille déjà fermée, par exemple au doigt, l'empêche de se rouvrir.
    return () => {
      if (isOpen.current) modal?.dismiss();
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const back = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose();
      return true;
    });
    return () => back.remove();
  }, [visible, onClose]);

  // Un autre écran s'ouvre, par exemple depuis une notification : la feuille ne reste pas par-dessus.
  useEffect(() => {
    if (visible && !focused) onClose();
  }, [visible, focused, onClose]);

  return (
    <BottomSheetModal
      ref={sheet}
      onDismiss={() => {
        isOpen.current = false;
        onClose();
      }}
      animationConfigs={motion}
      backdropComponent={Backdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.handle}
      accessible={false}
    >
      <BottomSheetScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.lg }]}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {text ? <Text style={styles.text}>{text}</Text> : null}
        <View style={styles.body}>{children}</View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}
