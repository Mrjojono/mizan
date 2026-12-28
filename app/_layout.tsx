import { useEffect } from "react";
import { Stack, useRouter, type Href } from "expo-router";
import * as Notifications from "expo-notifications";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { SessionGuard } from "@/features/auth/components/SessionGuard";
import { AuthProvider } from "@/features/auth/session";
import { LaunchGate } from "@/features/launch/components/LaunchGate";
import { LockGate } from "@/features/lock/components/LockGate";
import { isInAppLink } from "@/features/notifications/group";
import { useAppFonts } from "@/hooks/useAppFonts";
import { initNetworkMonitoring } from "@/hooks/useNetworkStatus";
import { queryClient } from "@/lib/queryClient";
import { screenTransition } from "@/motion";
import { colors, navigationTheme } from "@/theme";

export { CrashScreen as ErrorBoundary } from "@/components/ui/CrashScreen";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const loaded = useAppFonts();

  useEffect(() => {
    initNetworkMonitoring();
    // L'app a été ouverte en touchant une notification.
    void Notifications.getLastNotificationResponseAsync().then((response) => {
      const link = response?.notification.request.content.data?.link;
      if (typeof link === "string" && isInAppLink(link)) router.push(link as Href);
    });
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationTheme}>
        <AuthProvider>
          <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.white }}>
            <LaunchGate ready={loaded}>
              <LockGate>
                <BottomSheetModalProvider>
                  <OfflineBanner>
                    <StatusBar style="dark" />
                    <SessionGuard />
                    <Stack
                      screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: colors.white },
                        ...screenTransition.detail,
                      }}
                    >
                      {/* Entrer dans l'app ou en sortir est un fondu, pas un glissement. */}
                      <Stack.Screen name="index" options={{ animation: "fade" }} />
                      <Stack.Screen name="(auth)" options={{ animation: "fade" }} />
                      <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
                      <Stack.Screen name="challenge" options={screenTransition.task} />
                      <Stack.Screen name="cap/[category]" options={screenTransition.task} />
                    </Stack>
                  </OfflineBanner>
                </BottomSheetModalProvider>
              </LockGate>
            </LaunchGate>
          </GestureHandlerRootView>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
