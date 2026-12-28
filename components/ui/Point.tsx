import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { RoundIcon, type IconTone, type RenderIcon } from "./RoundIcon";
import { styles } from "./Point.styles";

type Props = {
  icon?: RenderIcon;
  /** À la place de l'icône ronde : un dessin ou un numéro. */
  mark?: ReactNode;
  title: string;
  text: string;
  tone?: IconTone;
  /** À droite, par exemple un interrupteur. */
  right?: ReactNode;
};

/** Une icône, un titre court, une phrase. */
export function Point({ icon, mark, title, text, tone, right }: Props) {
  return (
    <View style={styles.row}>
      {mark ?? (icon ? <RoundIcon icon={icon} tone={tone} /> : null)}
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
      {right}
    </View>
  );
}
