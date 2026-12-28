import { Stack } from "expo-router";
import { DetailStack } from "@/components/navigation/DetailStack";
import { screenTransition } from "@/motion";

export default function BankLayout() {
  return (
    <DetailStack>
      <Stack.Screen name="done" options={screenTransition.moment} />
    </DetailStack>
  );
}
