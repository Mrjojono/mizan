import { useEffect } from "react";
import { Text, View } from "react-native";
import { Redirect, Tabs } from "expo-router";
import { BookOpen, House, ReceiptText, Scale, Target, type LucideIcon } from "lucide-react-native";
import { NotificationToast } from "@/features/notifications/components/NotificationToast";
import { useAuth } from "@/features/auth/session";
import { useAutoSync } from "@/features/sources/hooks/useAutoSync";
import { registerForPushNotifications } from "@/services/push";
import { colors } from "@/theme";
import { TabIcon } from "./TabIcon";
import { styles } from "./TabsLayout.styles";

const TABS: { name: string; label: string; Icon: LucideIcon }[] = [
  { name: "index", label: "Accueil", Icon: House },
  { name: "analysis", label: "Dépenses", Icon: ReceiptText },
  { name: "score", label: "Équilibre", Icon: Scale },
  { name: "objectifs", label: "Objectifs", Icon: Target },
  { name: "education", label: "Apprendre", Icon: BookOpen },
];

export function TabsLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  useAutoSync();

  // Android pose sa question ici, une fois l'accueil visible.
  useEffect(() => {
    if (isAuthenticated) void registerForPushNotifications();
  }, [isAuthenticated]);

  if (isLoading) return <View style={styles.screen} />;
  if (!isAuthenticated) return <Redirect href="/(auth)/login" />;

  return (
    <View style={styles.screen}>
      <Tabs
        screenOptions={{
          headerShown: false,
          animation: "shift",
          sceneStyle: styles.screen,
          tabBarStyle: styles.bar,
          tabBarActiveTintColor: colors.ink,
          tabBarInactiveTintColor: colors.muted,
        }}
      >
        {TABS.map(({ name, label, Icon }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title: label,
              tabBarIcon: ({ color, focused }) => <TabIcon Icon={Icon} color={color} focused={focused} />,
              tabBarLabel: ({ color, focused }) => (
                <Text numberOfLines={1} style={[styles.label, focused && styles.labelFocused, { color }]}>
                  {label}
                </Text>
              ),
            }}
          />
        ))}
      </Tabs>
      <NotificationToast />
    </View>
  );
}
