import { Easing } from "react-native-reanimated";

/** Durées en ms. Une sortie est toujours plus courte que l'entrée. */
export const duration = {
  press: 120,
  exit: 180,
  enter: 300,
  screen: 350,
  data: 900,
  /** Changement de scène : l'onboarding, l'ouverture de l'app. */
  scene: 800,
} as const;

export const easing = {
  /** Entre dans l'écran : part vite, se pose doucement. */
  enter: Easing.bezier(0.2, 0.8, 0.2, 1),
  /** Quitte l'écran. */
  exit: Easing.bezier(0.4, 0, 1, 1),
  /** Se déplace en restant visible. */
  move: Easing.bezier(0.4, 0, 0.2, 1),
  /** Démarre et s'arrête en douceur : scènes et respirations. */
  soft: Easing.bezier(0.45, 0, 0.15, 1),
} as const;

export const spring = {
  /** Appui : net, sans rebond. */
  press: { damping: 22, stiffness: 420, mass: 0.6 },
  /** Doigt levé : revient en douceur, avec un souffle de rebond. */
  release: { damping: 15, stiffness: 260, mass: 0.7 },
  /** Objet qui se pose dans un plateau ou une tirelire : presque sans rebond. */
  drop: { damping: 17, stiffness: 90, mass: 1 },
  /** Balance : une ou deux oscillations lentes avant l'équilibre. */
  balance: { damping: 5, stiffness: 24, mass: 1.1 },
  /** Suit le doigt avec un léger retard, sans rebond. */
  follow: { damping: 26, stiffness: 130, mass: 1 },
  /** Récompense qui apparaît. */
  reward: { damping: 9, stiffness: 170, mass: 0.7 },
} as const;

/** Décalage entre deux éléments. Au-delà de `max`, tout arrive ensemble. */
export const stagger = { step: 45, max: 6 } as const;
