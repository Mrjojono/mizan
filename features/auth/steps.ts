import type { AuthResponseDto, ForgotPasswordResponseDto } from "@/types/auth";

/** Le serveur dit quelle étape suit. Une réponse inattendue devient une erreur, pas un écran muet. */
export function expectStep(res: AuthResponseDto | ForgotPasswordResponseDto, step: string) {
  if (res.step !== step) throw new Error(`Étape reçue : ${res.step}, attendue : ${step}`);
}
