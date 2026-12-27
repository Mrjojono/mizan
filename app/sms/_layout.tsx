import { Stack } from "expo-router";
import { DetailStack } from "@/components/navigation/DetailStack";
import { screenTransition } from "@/motion";

export default function SmsLayout() {
  return (
    <DetailStack>
      <Stack.Screen name="weighing" options={screenTransition.moment} />
      <Stack.Screen name="first" options={screenTransition.moment} />
    </DetailStack>
  );
}
