import { FieldError } from "@/components/ui/FieldError";
import type { SmsPermission } from "../sms/reader";

const TEXTS: Record<SmsPermission, string | null> = {
  granted: null,
  denied: "Android n’a pas donné l’accès. Vous pouvez réessayer ou saisir vos montants.",
  blocked: "Android ne pose plus la question. Ouvrez les réglages, puis Autorisations et SMS.",
};

/** Dit quoi faire quand Android a refusé l'accès. */
export function BlockedHint({ permission }: { permission: SmsPermission | null }) {
  const text = permission && TEXTS[permission];
  return text ? <FieldError message={text} /> : null;
}
