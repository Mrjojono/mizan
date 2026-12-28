import { useEffect, useState } from "react";
import { Keyboard, Platform, type KeyboardEvent, type LayoutChangeEvent } from "react-native";

const ios = Platform.OS === "ios";

/**
 * Place prise par le clavier en bas d'un écran plein.
 * Lit aussi un clavier déjà ouvert : d'un champ à l'écran suivant, le téléphone ne le signale pas.
 */
export function useKeyboardInset() {
  const [top, setTop] = useState<number | null>(() => Keyboard.metrics()?.screenY ?? null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const move = (event: KeyboardEvent, next: number | null) => {
      if (ios) Keyboard.scheduleLayoutAnimation(event);
      setTop(next);
    };
    const subscriptions = [
      Keyboard.addListener(ios ? "keyboardWillShow" : "keyboardDidShow", (event) => move(event, event.endCoordinates.screenY)),
      Keyboard.addListener(ios ? "keyboardWillHide" : "keyboardDidHide", (event) => move(event, null)),
    ];
    return () => subscriptions.forEach((subscription) => subscription.remove());
  }, []);

  return {
    visible: top !== null,
    inset: top && height ? Math.max(0, height - top) : 0,
    onLayout: (event: LayoutChangeEvent) => setHeight(event.nativeEvent.layout.height),
  };
}
