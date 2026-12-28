/**
 * Couleurs de Mizan. Une couleur = un sens, jamais de décor.
 * lagoon : ce qui entre ou reste. saffron : ce qui sort ou demande attention.
 * ink : le texte et l'action. danger : erreur, suppression ou niveau critique, rien d'autre.
 */
export const colors = {
  ink: "#1A1446",
  white: "#FFFFFF",

  lagoon: "#14B4C0",
  lagoonText: "#006B75",
  lagoonSoft: "#DDF4F5",
  lagoonMist: "#EAF6F2",

  saffron: "#FFB81C",
  saffronText: "#7A4F00",
  saffronSoft: "#FFF1CF",
  saffronMist: "#FFF7E6",
  saffronLight: "#FFE9B5",

  danger: "#B3261E",
  dangerSoft: "#FBE6E3",

  muted: "#5C5875",
  mist: "#F3F2F8",
  line: "#DEDCE9",
  border: "#8480A0",
} as const;

export type ColorName = keyof typeof colors;
