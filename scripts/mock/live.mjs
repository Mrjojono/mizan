/** Une opération arrive pendant l'essai : elle entre dans les chiffres et prévient l'app en direct. */
import { Server } from "socket.io";
import { addNotice, unreadOf } from "./account.mjs";
import { addLive } from "./ledger.mjs";
import { personFrom } from "./session.mjs";

const FIRST_MS = 20_000;
const NEXT_MS = 60_000;
const EVENTS = [
  { label: "Marché", amount: 12500, category: "ALIMENTATION", kind: "out", title: "12 500 F dépensés", body: "Au marché. Vos dépenses du mois sont à jour." },
  { label: "Reçu par mobile money", amount: 30000, category: "TRANSFERT", kind: "in", title: "30 000 F reçus", body: "Par mobile money. Votre balance bouge." },
];

export function startLive(http) {
  const io = new Server(http, { cors: { origin: "*" } });
  const told = new Map();
  io.of("/notifications").on("connection", (socket) => {
    const person = personFrom(socket.handshake.auth.token);
    if (!person.ready || person.broken) return;
    const tell = () => {
      const event = EVENTS[told.get(person.id) ?? 0];
      if (!event) return;
      told.set(person.id, (told.get(person.id) ?? 0) + 1);
      addLive(person, event);
      socket.emit("notification", addNotice(person, event));
      socket.emit("unread_count", unreadOf(person));
      timer = setTimeout(tell, NEXT_MS);
    };
    let timer = setTimeout(tell, FIRST_MS);
    socket.on("disconnect", () => clearTimeout(timer));
  });
}
