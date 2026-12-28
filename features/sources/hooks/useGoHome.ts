import { useRouter } from "expo-router";
import { updateSources } from "../sourcesStore";

/** Termine le parcours : la question ne sera plus posée à l'ouverture. */
export function useGoHome() {
  const router = useRouter();
  return () => {
    updateSources({ asked: true });
    router.dismissTo("/(tabs)");
  };
}
