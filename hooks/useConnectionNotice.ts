import { useEffect, useState } from "react";
import { useNetworkStatus } from "./useNetworkStatus";

export type ConnectionNotice = "no-network" | "server-down" | "back";
const BACK_FOR = 2500;

/** Ce qu'il faut dire de la connexion. null quand tout va bien. */
export function useConnectionNotice(): ConnectionNotice | null {
  const { connectionStatus } = useNetworkStatus();
  const [last, setLast] = useState(connectionStatus);
  const [back, setBack] = useState(false);

  // Comparé pendant le rendu : le message change en même temps que l'état.
  if (last !== connectionStatus) {
    setLast(connectionStatus);
    setBack(connectionStatus === "connected");
  }

  useEffect(() => {
    if (!back) return;
    const timer = setTimeout(() => setBack(false), BACK_FOR);
    return () => clearTimeout(timer);
  }, [back]);

  if (connectionStatus !== "connected") return connectionStatus;
  return back ? "back" : null;
}
