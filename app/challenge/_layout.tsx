import { Stack } from "expo-router";
import { DetailStack } from "@/components/navigation/DetailStack";
import { screenTransition } from "@/motion";

export default function ChallengeLayout() {
  return (
    <DetailStack>
      <Stack.Screen name="index" options={screenTransition.moment} />
      <Stack.Screen name="play" options={screenTransition.moment} />
    </DetailStack>
  );
}
