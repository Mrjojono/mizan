import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { block, colors, space, type } from "@/theme";

type Props = { title: string; text: string; tone?: "neutral" | "attention"; children?: ReactNode };

/** Encadré : un fait à retenir, et parfois un bouton. */
export function NoteCard({ title, text, tone = "neutral", children }: Props) {
  return (
    <View style={[styles.card, tone === "attention" && styles.attention]}>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { ...block, gap: space.md, backgroundColor: colors.mist },
  attention: { backgroundColor: colors.saffronSoft },
  texts: { gap: space.xs },
  title: { ...type.title3, color: colors.ink },
  text: { ...type.body, color: colors.ink },
});
