import { useCallback, useEffect, useState } from "react";

/** Compte à rebours en secondes, basé sur l'heure : il reste juste si l'app passe en arrière-plan. */
export function useCountdown(seconds: number) {
  const [endsAt, setEndsAt] = useState(() => Date.now() + seconds * 1000);
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [endsAt]);

  const restart = useCallback(() => setEndsAt(Date.now() + seconds * 1000), [seconds]);
  const label = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return { left, label, restart };
}
