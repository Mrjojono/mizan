import type { Href } from "expo-router";

export type Answer = { question: string; answer: string; action?: { label: string; to: Href } };

export const ANSWERS: Answer[] = [
  {
    question: "Pourquoi mon solde est-il estimé ?",
    answer:
      "Mizan le calcule à partir des SMS de votre banque. Il n’a pas accès à votre compte. Un retrait sans SMS ou un message effacé crée un écart : votre banque a toujours le chiffre exact.",
    action: { label: "Corriger mes montants", to: "/sms/amounts" },
  },
  {
    question: "Mes opérations n’apparaissent pas",
    answer: "Vérifiez que la lecture des SMS est activée, puis tirez l’accueil vers le bas pour actualiser.",
    action: { label: "Ouvrir la lecture des SMS", to: "/sms/settings" },
  },
  {
    question: "Comment mon score est-il calculé ?",
    answer: "Quatre parties comptent autant : vos dépenses, vos crédits, votre épargne et la régularité de vos revenus.",
    action: { label: "Voir le calcul", to: "/balance/how" },
  },
  {
    question: "Mizan peut-il déplacer mon argent ?",
    answer: "Non. Mizan lit et calcule, il ne fait ni virement ni paiement.",
  },
  {
    question: "Comment supprimer mon compte ?",
    answer: "Contactez votre agence ou le service client. Mizan ne peut pas encore le faire depuis l’app.",
  },
];

/** Ce que l'app fait vraiment. Chaque phrase doit rester vraie quand le code change. */
export const PRIVACY = [
  {
    title: "Ce que Mizan envoie",
    text: "Seulement les SMS de votre banque et de votre mobile money qui parlent d’une opération, pour analyser vos revenus et vos dépenses. Et seulement si vous l’avez accepté.",
  },
  {
    title: "Ce que le service garde pour vous",
    text: "Votre compte, vos objectifs, les leçons terminées et vos réglages de notifications, pour les retrouver à votre prochaine connexion.",
  },
  {
    title: "Ce qui reste dans ce téléphone",
    text: "Vos conversations, vos codes de sécurité, les montants saisis à la main, les gestes cochés dans votre plan et vos cauris.",
  },
  {
    title: "Ce que vous pouvez couper",
    text: "La lecture des SMS, à tout moment, pour la banque ou le mobile money.",
  },
  {
    title: "Vos droits",
    text: "Vous pouvez demander à consulter, corriger ou supprimer vos données. Adressez-vous à votre agence ou au service client.",
  },
];
