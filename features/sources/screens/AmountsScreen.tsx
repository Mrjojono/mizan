import { useState } from "react";
import { useRouter } from "expo-router";
import { AmountField } from "@/components/ui/AmountField";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { haptic } from "@/motion";
import { updateSources, useSources } from "../sourcesStore";

export function AmountsScreen() {
  const router = useRouter();
  const { manual } = useSources();
  const [income, setIncome] = useState(manual?.income ?? null);
  const [fixed, setFixed] = useState(manual?.fixed ?? null);
  const [other, setOther] = useState(manual?.other ?? null);
  const [checked, setChecked] = useState(false);

  const save = () => {
    setChecked(true);
    if (!income || fixed === null) return haptic.error();
    updateSources({ asked: true, manual: { income, fixed, other: other ?? 0 } });
    router.push("/sms/first");
  };

  return (
    <FormScreen
      title="Qu’est-ce qui entre et sort chaque mois ?"
      subtitle="Un ordre de grandeur suffit. Vous pourrez corriger."
      footer={<Button label="Voir ma balance" onPress={save} />}
    >
      <AmountField
        autoFocus
        label="Revenus du mois, en F"
        value={income}
        onChange={setIncome}
        error={checked && !income ? "Entrez ce que vous gagnez en un mois." : undefined}
      />
      <AmountField
        label="Loyer et charges fixes, en F"
        value={fixed}
        onChange={setFixed}
        error={checked && fixed === null ? "Entrez un montant, ou 0 si vous n’en avez pas." : undefined}
      />
      <AmountField label="Autres dépenses, en F" hint="Facultatif. Nourriture, transport, sorties." value={other} onChange={setOther} />
    </FormScreen>
  );
}
