import { Stack } from "expo-router";
import { DetailStack } from "@/components/navigation/DetailStack";
import { screenTransition } from "@/motion";

export default function GoalLayout() {
  return (
    <DetailStack>
      <Stack.Screen name="[id]/deposit" options={screenTransition.task} />
      <Stack.Screen name="[id]/edit" options={screenTransition.task} />
      <Stack.Screen name="[id]/reached" options={screenTransition.moment} />
    </DetailStack>
  );
}
