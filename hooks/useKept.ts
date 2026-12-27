import { useState } from "react";

/** Garde la dernière valeur connue, pour qu'une feuille ne se vide pas pendant qu'elle se ferme. */
export function useKept<T>(value: T | null): T | null {
  const [kept, setKept] = useState(value);
  if (value !== null && value !== kept) setKept(value);
  return value ?? kept;
}
