import { useEffect } from "react";
import { DevSettings, View } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "@/features/auth/session";
import { forgetOnboarding } from "@/features/onboarding/hooks/useOnboardingSeen";

/** En développement : déconnecte, oublie l'onboarding et relance l'app. Ouvrir avec oraapp:///replay */
export function ReplayScreen() {
  const { logout } = useAuth();

  useEffect(() => {
    if (!__DEV__) return;
    Promise.all([forgetOnboarding(), logout()]).finally(() => DevSettings.reload());
  }, [logout]);

  return __DEV__ ? <View /> : <Redirect href="/" />;
}
