import { AccountNumberForm } from "@/features/auth/components/AccountNumberForm";
import { CodeForm } from "@/features/auth/components/CodeForm";
import { useLinkBank } from "../hooks/useLinkBank";

export function LinkBankScreen() {
  const link = useLinkBank();
  const { error, submitting } = link;

  if (link.sentTo !== null)
    return (
      <CodeForm
        step="Étape 2 sur 2"
        title="Entrez le code envoyé par votre banque"
        subtitle={`Envoyé à ${link.sentTo}, le contact que votre banque a pour vous. S’il a changé, passez à votre agence.`}
        error={error}
        submitting={submitting}
        onEdit={link.clearError}
        onSubmit={link.verifyCode}
        onResend={link.resendCode}
        onBack={link.backToAccount}
      />
    );

  return (
    <AccountNumberForm
      step="Étape 1 sur 2"
      title="Reliez votre compte bancaire"
      subtitle="Votre banque enverra un code au contact qu’elle connaît, pour vérifier que ce compte est à vous."
      account={link.account}
      error={error}
      submitting={submitting}
      onChange={link.changeAccount}
      onSubmit={link.checkAccount}
    />
  );
}
