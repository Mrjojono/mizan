/** Le lien web de l'email finit par /auth/set-password : on l'envoie vers le bon écran. */
export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  return path.replace(/^(https?:\/\/[^/]+)?\/auth\/set-password/, "/set-password");
}
