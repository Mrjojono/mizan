/**
 * EXPÉDITEURS DE SMS LUS PAR MIZAN
 *
 * Écrivez chaque nom comme il s'affiche en haut de la conversation dans l'app Messages.
 * Majuscules, espaces et tirets ne comptent pas : "T-Money", "TMoney" et "t money" sont pareils.
 * Le pays à la fin est accepté : "Orabank" lit aussi "ORABANK CI" et "ORABANK-TG".
 * Un numéro court est possible ("36111"), jamais le numéro d'une personne.
 *
 * Après un changement : `npm test` vérifie les noms, puis on ferme et on rouvre l'app.
 * Un nom ajouté est relu sur six mois. Les autres ne sont pas renvoyés.
 * Un expéditeur absent d'ici n'est jamais lu.
 */
export const SMS_SENDERS = {
  /** Interrupteur « Ma banque » */
  bank: ["Orabank"],

  /** Interrupteur « Mobile money » */
  mobileMoney: [
    "Orange Money",
    "MobileMoney",
    "MTN MoMo",
    "MoMo",
    "Moov Money",
    "Flooz",
    "T-Money",
    "Mixx by Yas",
    "Wave",
  ],
};
