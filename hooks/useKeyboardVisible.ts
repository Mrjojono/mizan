import { useEffect, useState } from "react";
import { Keyboard } from "react-native";

export function useKeyboardVisible() {
  const [visible, setVisible] = useState(() => Keyboard.isVisible());

  useEffect(() => {
    const subscriptions = [
      Keyboard.addListener("keyboardDidShow", () => setVisible(true)),
      Keyboard.addListener("keyboardDidHide", () => setVisible(false)),
    ];
    return () => subscriptions.forEach((subscription) => subscription.remove());
  }, []);

  return visible;
}
