import { QueryClient } from "@tanstack/react-query";
import { isOffline } from "./errors";

/** On réessaie seulement si le serveur n'a pas répondu : un refus ne changera pas en insistant. */
export const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: (count, error) => isOffline(error) && count < 2 } },
});
