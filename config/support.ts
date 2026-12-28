/**
 * Contacts du service client, montrés dans Profil > Aide.
 * À vérifier avant la mise en ligne. Laissez "" pour ne pas afficher une ligne.
 */
export const support = {
  phone: process.env.EXPO_PUBLIC_SUPPORT_PHONE ?? "22 20 30 40",
  email: process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? "support@orabank.net",
};
