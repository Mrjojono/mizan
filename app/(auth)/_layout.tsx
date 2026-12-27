import { Stack } from "expo-router";
import { screenTransition } from "@/motion";
import { colors } from "@/theme";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.white },
        ...screenTransition.detail,
      }}
    >
      <Stack.Screen name="link-sent" options={screenTransition.moment} />
      <Stack.Screen name="ready" options={{ ...screenTransition.moment, gestureEnabled: false }} />
    </Stack>
  );
}
