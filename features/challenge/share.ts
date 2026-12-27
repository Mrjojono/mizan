import { Share } from "react-native";

const QUESTION = "sur 10 billets dépensés, combien partent dans ton logement ?";

/** Ouvre le partage du téléphone. Aucun montant dans le message. */
export function shareChallenge(won = 0, total = 0) {
  const message =
    won > 0
      ? `J’ai gagné ${won} cauri${won > 1 ? "s" : ""} sur ${total} au défi Mizan. Et toi, ${QUESTION}`
      : `Je joue au défi Mizan. À toi : ${QUESTION}`;
  return Share.share({ message }).catch(() => undefined);
}
