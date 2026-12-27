import { View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { useAuth } from "@/features/auth/session";
import { canReadSms } from "@/features/sources/sms/reader";
import { useSources, useSourcesReady } from "@/features/sources/sourcesStore";
import { useLaunchStore } from "@/features/launch/launchStore";
import { LAST } from "../content";
import { useOnboardingSeen } from "../hooks/useOnboardingSeen";
import { OnboardingScreen } from "./OnboardingScreen";
import { styles } from "./OnboardingScreen.styles";

/** Porte d'entrée : la suite si la session est ouverte, sinon l'onboarding. */
export function WelcomeScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const opened = useLaunchStore((s) => s.opened);
  const { seen, markSeen } = useOnboardingSeen();
  const { asked } = useSources();
  const sourcesReady = useSourcesReady();

  if (isLoading || seen === null || !sourcesReady) return <View style={styles.loading} />;

  // Redirect attend que cet écran soit devant. Il reste monté sous l'inscription :
  // une redirection immédiate ferait sauter « Votre compte est prêt ».
  if (isAuthenticated) {
    // La première fois, on demande d'abord d'où viendront les chiffres.
    const firstTime = canReadSms ? "/sms" : "/sms/without";
    return (
      <View style={styles.loading}>
        <Redirect href={asked ? "/(tabs)" : firstTime} />
      </View>
    );
  }

  const leave = (path: "/(auth)/account" | "/(auth)/login") => {
    markSeen();
    router.push(path);
  };

  return (
    <OnboardingScreen
      start={seen ? LAST : 0}
      play={opened}
      onSignUp={() => leave("/(auth)/account")}
      onLogin={() => leave("/(auth)/login")}
    />
  );
}
