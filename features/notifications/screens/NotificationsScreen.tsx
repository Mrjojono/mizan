import { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Button } from "@/components/ui/Button";
import { DetailSheet, type Detail } from "@/components/ui/DetailSheet";
import { FormScreen } from "@/components/ui/FormScreen";
import { Section } from "@/components/ui/Section";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMarkAllRead, useMarkRead, useNotificationList } from "@/queries/useNotifications";
import type { Notification } from "@/services/notifications";
import { useNotificationStore } from "@/stores/notificationStore";
import { colors, type } from "@/theme";
import { NotificationRow } from "../components/NotificationRow";
import { groupByDay, isInAppLink } from "../group";

export function NotificationsScreen() {
  const router = useRouter();
  const items = useNotificationStore((s) => s.notifications);
  const { isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = useNotificationList();
  const markRead = useMarkRead().mutate;
  const markAllRead = useMarkAllRead().mutate;
  const now = new Date();
  const [opened, setOpened] = useState<Notification | null>(null);

  const open = (item: Notification) => {
    if (!item.isRead) markRead(item.id);
    setOpened(item);
  };

  const detailOf = ({ title, body, link }: Notification): Detail => ({
    title,
    text: body,
    rows: [],
    action: isInAppLink(link) ? { label: "Ouvrir", onPress: () => router.push(link as Href) } : undefined,
  });

  return (
    <FormScreen
      title="Notifications"
      action={items.some((item) => !item.isRead) ? <Button variant="link" label="Tout marquer lu" onPress={() => markAllRead()} /> : null}
      footer={null}
    >
      {isLoading && items.length === 0 ? <Skeleton rows={4} /> : null}
      {!isLoading && items.length === 0 ? (
        <>
          <Text style={styles.text}>
            {isError
              ? "Vos notifications n’ont pas pu être chargées."
              : "Rien pour l’instant. Mizan vous écrit quand il y a quelque chose à faire."}
          </Text>
          <Button
            variant="soft"
            label={isError ? "Réessayer" : "Choisir ce qui me prévient"}
            onPress={() => (isError ? void refetch() : router.push("/notification-prefs"))}
          />
        </>
      ) : null}
      {groupByDay(items, now).map((group) => (
        <Section key={group.title} title={group.title}>
          {group.items.map((item) => (
            <NotificationRow key={item.id} item={item} now={now} onPress={() => open(item)} />
          ))}
        </Section>
      ))}
      {hasNextPage ? <Button variant="soft" label="Voir plus" loading={isFetchingNextPage} onPress={() => void fetchNextPage()} /> : null}
      <DetailSheet detail={opened && detailOf(opened)} onClose={() => setOpened(null)} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({ text: { ...type.body, color: colors.muted } });
