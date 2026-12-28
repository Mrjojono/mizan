import type { ReactNode } from "react";
import { PressableScale } from "@/motion";
import { styles } from "./IconButton.styles";

type Props = { label: string; onPress: () => void; children: ReactNode; filled?: boolean; /** Fond blanc, sur un écran coloré. */ onTint?: boolean };

/** Bouton sans texte : `label` est obligatoire, c'est lui que le lecteur d'écran annonce. */
export function IconButton({ label, onPress, children, filled = false, onTint = false }: Props) {
  return (
    <PressableScale to={0.92} onPress={onPress} accessibilityLabel={label} style={[styles.button, (filled || onTint) && styles.filled, onTint && styles.onTint]}>
      {children}
    </PressableScale>
  );
}
