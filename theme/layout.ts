export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 12, md: 16, lg: 24, full: 999 } as const;
/** Grand bloc de couleur : d'un bord à l'autre de l'écran, sans arrondi. À poser dans une marge de `space.lg`. */
export const block = { marginHorizontal: -space.lg, padding: space.lg } as const;
/** Zone de toucher minimale, en points. */
export const touchTarget = 48;
