import { Stack } from "expo-router";
import { DetailStack } from "@/components/navigation/DetailStack";
import { screenTransition } from "@/motion";

export default function TwoStepLayout() {
  return (
    <DetailStack>
      <Stack.Screen name="intro" options={screenTransition.moment} />
      <Stack.Screen name="done" options={screenTransition.moment} />
    </DetailStack>
  );
}
