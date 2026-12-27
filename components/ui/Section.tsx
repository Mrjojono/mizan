import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, space, type } from "@/theme";

/** Titre de section et ses lignes. `action` : un lien à droite du titre. */
export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.head}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {action}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space.md },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 32 },
  title: { ...type.title3, flexShrink: 1, color: colors.ink },
});
