import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { isOffline } from "@/lib/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { setPassword, verifySetPasswordToken } from "../api";
import { useAuth } from "../session";
import { isStrongPassword } from "../validation";

type LinkStatus = "checking" | "valid" | "invalid" | "offline";

/** Fin de l'inscription, ouverte depuis le lien reçu par email. */
export function useSetPassword(token?: string) {
  const router = useRouter();
  const { signIn } = useAuth();
  const { error, submitting, submit, fail, clearError } = useSubmit();

  const link = useQuery({
    queryKey: ["set-password-link", token],
    queryFn: () => verifySetPasswordToken({ token: token! }),
    enabled: !!token,
    retry: false,
    gcTime: 0,
  });

  const getStatus = (): LinkStatus => {
    if (!token) return "invalid";
    if (link.isFetching) return "checking";
    if (link.isError) return isOffline(link.error) ? "offline" : "invalid";
    return link.data?.valid ? "valid" : "invalid";
  };

  const save = (password: string) => {
    if (!token) return;
    if (!isStrongPassword(password)) return fail("Il manque encore un élément de la liste.");
    return submit(async () => {
      await signIn(await setPassword({ token, password }));
      router.replace("/(auth)/ready");
    }, "Le mot de passe n’a pas été enregistré. Réessayez.");
  };

  return { status: getStatus(), retry: link.refetch, error, submitting, clearError, save };
}
