import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "onboardingSeen";

/** null pendant la lecture. Une personne déjà venue arrive directement aux boutons. */
export function useOnboardingSeen() {
  const [seen, setSeen] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((value) => setSeen(value === "true"))
      .catch(() => setSeen(false));
  }, []);

  return { seen, markSeen: () => void AsyncStorage.setItem(KEY, "true").catch(() => {}) };
}

export const forgetOnboarding = () => AsyncStorage.removeItem(KEY);
