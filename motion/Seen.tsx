import { createContext, use, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollView, useWindowDimensions, type ScrollViewProps, type View } from "react-native";

type Check = () => void;
const SeenContext = createContext<Set<Check> | null>(null);

/** Défilement qui prévient ses enfants quand ils arrivent à l'écran. Voir useSeen. */
export function SeenScrollView({ children, ...rest }: ScrollViewProps & { children: ReactNode }) {
  const [checks] = useState(() => new Set<Check>());
  return (
    <SeenContext value={checks}>
      <ScrollView {...rest} scrollEventThrottle={64} onScroll={() => checks.forEach((check) => check())}>
        {children}
      </ScrollView>
    </SeenContext>
  );
}

/**
 * Vrai dès que l'élément est à l'écran, et pour toujours : une barre plus bas ne se remplit pas sans témoin.
 * Hors d'un SeenScrollView, vrai dès qu'il est posé.
 */
export function useSeen() {
  const checks = use(SeenContext);
  const { height } = useWindowDimensions();
  const ref = useRef<View>(null);
  const [seen, setSeen] = useState(false);

  const check = useCallback(() => {
    ref.current?.measureInWindow((_x, y) => {
      if (!checks || y < height * 0.94) setSeen(true);
    });
  }, [checks, height]);

  useEffect(() => {
    if (seen || !checks) return;
    checks.add(check);
    return () => void checks.delete(check);
  }, [check, checks, seen]);

  return { ref, seen, onLayout: check };
}
