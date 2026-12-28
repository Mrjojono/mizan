import { useState } from "react";
import { Linking } from "react-native";
import { haptic } from "@/motion";
import { askSmsPermission, type SmsPermission } from "../sms/reader";
import { SMS_SOURCES } from "../sms/senders";
import { updateSms, updateSources } from "../sourcesStore";

/** Demande l'accès, puis note l'accord. Renvoie vrai si la lecture est permise. */
export function useSmsAccess() {
  const [permission, setPermission] = useState<SmsPermission | null>(null);

  const allow = async (sources = SMS_SOURCES) => {
    if (permission === "blocked") {
      setPermission(null);
      await Linking.openSettings();
      return false;
    }
    const answer = await askSmsPermission();
    setPermission(answer);
    if (answer !== "granted") {
      haptic.error();
      return false;
    }
    updateSources({ asked: true });
    sources.forEach((source) => updateSms(source, { on: true }));
    return true;
  };

  return { permission, allow };
}
