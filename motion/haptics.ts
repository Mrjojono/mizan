import * as Haptics from "expo-haptics";

const ignore = () => {};

/** Le retour tactile confirme un résultat. Jamais sur une simple navigation. */
export const haptic = {
  select: () => void Haptics.selectionAsync().catch(ignore),
  drop: () => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(ignore),
  success: () => void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore),
  error: () => void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(ignore),
};
