import type { ReactNode } from "react";
import { Stack } from "expo-router";
import { screenTransition } from "@/motion";
import { colors } from "@/theme";

/** Pile d'écrans clairs qui s'ouvrent depuis un onglet. `children` : les écrans à transition spéciale. */
export function DetailStack({ children }: { children?: ReactNode }) {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.white },
        ...screenTransition.detail,
      }}
    >
      {children}
    </Stack>
  );
}
