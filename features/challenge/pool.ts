/** Questions qui ne dépendent pas des chiffres de la personne. Chaque réponse se vérifie dans l'app ou par un calcul. */

export type StepIcon = "box" | "house" | "friends" | "later" | "credit" | "price" | "phone";
export type Step = { label: string; icon: StepIcon };

/** `steps` est dans le bon ordre. */
export const ORDERS: { id: string; title: string; steps: Step[]; why: string; aboutPay?: boolean }[] = [
  {
    id: "pay",
    title: "La paie tombe. Dans quel ordre faites-vous ?",
    steps: [
      { label: "Remplir la tirelire", icon: "box" },
      { label: "Payer le loyer", icon: "house" },
      { label: "Sortir avec les amis", icon: "friends" },
    ],
    why: "Servie en premier, l’épargne ne dépend plus de ce qui reste.",
    aboutPay: true,
  },
  {
    id: "surprise",
    title: "Une dépense imprévue arrive. Par quoi commencer ?",
    steps: [
      { label: "Prendre dans la réserve", icon: "box" },
      { label: "Repousser un plaisir", icon: "later" },
      { label: "Demander un crédit", icon: "credit" },
    ],
    why: "Le crédit passe en dernier : c’est le seul des trois qui coûte des intérêts.",
  },
  {
    id: "phone",
    title: "Vous voulez un téléphone neuf. Dans quel ordre ?",
    steps: [
      { label: "Fixer un prix à ne pas dépasser", icon: "price" },
      { label: "Mettre de côté chaque mois", icon: "box" },
      { label: "Acheter", icon: "phone" },
    ],
    why: "L’achat arrive quand l’argent est là. Rien à rembourser ensuite.",
  },
];

export const TRUTHS: { id: string; statement: string; answer: boolean; title: string; why: string }[] = [
  {
    id: "weekly",
    statement: "En gardant 5 000 F par semaine, on dépasse 250 000 F en un an",
    answer: true,
    title: "260 000 F en un an",
    why: "52 semaines à 5 000 F. Un petit montant répété finit par peser lourd.",
  },
  {
    id: "daily",
    statement: "1 500 F par jour, c’est plus d’un demi-million par an",
    answer: true,
    title: "547 500 F en un an",
    why: "365 jours à 1 500 F. Les petites dépenses se voient mieux sur une année.",
  },
  {
    id: "plan",
    statement: "Cocher un geste de votre plan fait monter votre score",
    answer: false,
    title: "Seules vos opérations comptent",
    why: "La coche est là pour vous aider à suivre. Le score bouge quand votre argent bouge.",
  },
  {
    id: "deposit",
    statement: "Noter un versement dans Mizan déplace l’argent sur votre compte",
    answer: false,
    title: "Mizan ne touche pas à votre argent",
    why: "Faites le virement dans votre banque, puis notez-le ici pour suivre votre objectif.",
  },
  {
    id: "codes",
    statement: "Mizan envoie les codes de sécurité reçus par SMS",
    answer: false,
    title: "Vos codes restent chez vous",
    why: "Seuls les messages d’opérations partent pour l’analyse. Ne donnez jamais un code à personne.",
  },
];
