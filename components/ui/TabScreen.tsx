import { useState, type ReactNode } from "react";
import { RefreshControl, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useIsFocused } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SeenScrollView } from "@/motion/Seen";
import { colors, space } from "@/theme";

/** Écran d'un onglet : fond blanc, défilement, tirer pour rafraîchir. */
export function TabScreen({ children, onRefresh }: { children: ReactNode; onRefresh: () => Promise<unknown> }) {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const [refreshing, setRefreshing] = useState(false);

  const refresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  return (
    // Marge hors du défilement : les textes ne passent pas sous l'heure.
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {/* Les onglets restent montés : seul celui qu'on voit règle la barre d'état. */}
      {focused ? <StatusBar style="dark" /> : null}
      <SeenScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} colors={[colors.ink]} tintColor={colors.ink} />
        }
      >
        {children}
      </SeenScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { gap: space.lg, paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.xl },
});
