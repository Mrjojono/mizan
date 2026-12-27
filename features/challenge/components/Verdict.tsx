import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CowrieSlot, CowrieFlip } from "@/components/brand";
import { space, type, colors } from "@/theme";

/** Le résultat en deux mots. Gagné : le cauri se retourne. */
export function Verdict({ won, title }: { won: boolean; title: string }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.row}>
      {won ? <CowrieFlip revealed={revealed} size={52} /> : <CowrieSlot size={52} />}
      <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.md },
  title: { ...type.title1, flex: 1, color: colors.ink },
});
