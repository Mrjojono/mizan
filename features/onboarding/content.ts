import { colors } from "@/theme";

/** Des fonds clairs et proches : on change d'ambiance, jamais de contraste. */
export const SLIDES = [
  { title: "Mizan veut dire balance", text: "Votre argent y trouve son équilibre.", background: colors.saffronSoft },
  {
    title: "Voyez ce qui entre\net ce qui sort",
    text: "Vos revenus d’un côté, vos dépenses de l’autre.",
    background: colors.lagoonMist,
  },
  {
    title: "Gardez un peu plus\nchaque mois",
    text: "Mizan vous aide à remplir la tirelire.",
    background: colors.saffronMist,
  },
  { title: "On commence ?", text: "Il vous faut votre numéro de compte.", background: colors.saffronLight },
] as const;

export const LAST = SLIDES.length - 1;

/**
 * Calculées ici et pas dans les animations : React Compiler sort les petites fonctions
 * des worklets, et `.map((s) => ...)` y fait planter l'app.
 */
export const STEPS = SLIDES.map((_, i) => i);
export const BACKGROUNDS = SLIDES.map((s) => s.background);
