import { useRouter } from "expo-router";
import { useSubmit } from "@/hooks/useSubmit";
import { registerStep1, registerStep2, registerStep3, resendOtp } from "../api";
import { expectStep } from "../steps";
import { ACCOUNT_LENGTH, CODE_LENGTH, isEmail, onlyDigits } from "../validation";

/** Inscription : compte, email, code. Le mot de passe se crée ensuite depuis le lien reçu. */
export function useSignUp() {
  const router = useRouter();
  const { error, submitting, submit, fail, clearError } = useSubmit();

  const checkAccount = (input: string) => {
    const account = onlyDigits(input);
    if (account.length !== ACCOUNT_LENGTH) {
      return fail(`Le numéro de compte a ${ACCOUNT_LENGTH} chiffres.`);
    }
    return submit(async () => {
      expectStep(await registerStep1({ accountNumber: account }), "verify_contact");
      router.push({ pathname: "/(auth)/email", params: { account } });
    }, "Nous ne trouvons pas ce compte. Vérifiez le numéro.");
  };

  const sendCode = (account: string, input: string) => {
    const contact = input.trim();
    if (!isEmail(contact)) return fail("Cette adresse n’est pas complète. Exemple : afi@example.com");
    return submit(async () => {
      expectStep(await registerStep2({ accountNumber: account, contact, contactType: "email" }), "verify_otp");
      router.push({ pathname: "/(auth)/code", params: { account, contact } });
    }, "Cette adresse ne correspond pas au compte.");
  };

  const verifyCode = (account: string, contact: string, code: string) => {
    if (code.length !== CODE_LENGTH) return fail(`Le code a ${CODE_LENGTH} chiffres.`);
    return submit(async () => {
      expectStep(await registerStep3({ accountNumber: account, otp: code }), "link_sent");
      router.replace({ pathname: "/(auth)/link-sent", params: { contact } });
    }, "Ce code n’est pas bon, ou il a expiré.");
  };

  const resendCode = async (account: string) => {
    await resendOtp({ accountNumber: account });
  };

  return { error, submitting, clearError, checkAccount, sendCode, verifyCode, resendCode };
}
