/**
 * Les personnes d'exemple. Le début de l'adresse email choisit la personne : koffi@… ouvre Koffi.
 * bills : [nom, montant, jours avant le prochain, catégorie]. spending : [nom, montant, catégorie, jour du mois].
 * past : [part des dépenses variables, revenus], du mois dernier au plus ancien.
 */
const pay = (amount) => ["Salaire", amount, "SALAIRE", 1];
const received = (amount, day = 12) => ["Reçu par mobile money", amount, "TRANSFERT", day];
const sales = (amount, day) => ["Ventes de la boutique", amount, "VENTES", day];

const afi = {
  name: "Afi Mensah",
  balance: 98000,
  income: [pay(450000), received(43000), received(20000, 19)],
  bills: [
    ["Loyer", 80000, 5, "LOGEMENT"],
    ["Salle de sport", 10000, 5, "LOISIRS"],
    ["Assurance auto", 15000, 9, "TRANSPORT"],
    ["Netflix", 7500, 14, "LOISIRS"],
    ["Spotify", 5000, 19, "LOISIRS"],
  ],
  spending: [
    ["Marché", 32000, "ALIMENTATION", 3],
    ["Pharmacie", 39000, "SANTÉ", 6],
    ["Électricité", 28000, "LOGEMENT", 8],
    ["Carburant", 24000, "TRANSPORT", 9],
    ["Supermarché", 41500, "ALIMENTATION", 10],
    ["Eau", 9500, "LOGEMENT", 12],
    ["Taxi", 9500, "TRANSPORT", 15],
    ["Marché", 30000, "ALIMENTATION", 17],
    ["Crédit téléphone", 12000, "TELECOM", 18],
    ["Restaurant", 18000, "LOISIRS", 21],
    ["Envoi à la famille", 29000, "FAMILLE", 24],
  ],
  past: [
    [0.92, [pay(293000)]],
    [1.1, [pay(450000), received(81000)]],
    [0.96, [pay(450000), received(40000)]],
    [1.02, [pay(450000), received(55000)]],
    [0.9, [pay(450000), received(45000)]],
  ],
  scores: { C1_expenses: 5, C2_debt: 65, C3_savings: 8, C4_stability: 36 },
  history: [38, 42, 35, 33, 29],
  goals: [
    ["Fonds d’urgence", 500000, 150000, 50000],
    ["Téléphone", 300000, 280000, 20000],
  ],
  habits: { months: 4, average: 35000, days: 18 },
};

const koffi = {
  name: "Koffi Adjei",
  balance: 642000,
  income: [pay(720000)],
  bills: [
    ["Loyer", 120000, 6, "LOGEMENT"],
    ["École des enfants", 45000, 8, "EDUCATION"],
    ["Internet", 25000, 12, "TELECOM"],
  ],
  spending: [
    ["Marché", 46000, "ALIMENTATION", 4],
    ["Virement vers l’épargne", 100000, "EPARGNE", 2],
    ["Carburant", 35000, "TRANSPORT", 7],
    ["Électricité", 22000, "LOGEMENT", 9],
    ["Marché", 41000, "ALIMENTATION", 16],
    ["Restaurant", 16000, "LOISIRS", 20],
  ],
  past: [[1.04, [pay(720000)]], [0.95, [pay(720000)]], [1.1, [pay(720000)]], [1, [pay(700000)]], [0.98, [pay(700000)]]],
  scores: { C1_expenses: 78, C2_debt: 90, C3_savings: 74, C4_stability: 88 },
  history: [70, 71, 74, 78, 80],
  goals: [["Terrain", 3000000, 1850000, 100000]],
  habits: { months: 6, average: 100000, days: 140 },
};

const awa = {
  name: "Awa Diallo",
  balance: -18500,
  income: [sales(62000, 4), sales(38000, 11), sales(74000, 18), received(25000, 22)],
  bills: [
    ["Loyer du local", 60000, 4, "LOGEMENT"],
    ["Remboursement de crédit", 42000, 11, "SERVICES"],
  ],
  spending: [
    ["Marchandises", 88000, "SHOPPING", 3],
    ["Marché", 27000, "ALIMENTATION", 9],
    ["Transport", 14000, "TRANSPORT", 13],
    ["Retrait", 20000, "RETRAIT", 19],
    ["Frais de découvert", 3500, "FRAIS", 23],
  ],
  past: [[0.8, [sales(205000, 9)]], [1.3, [sales(310000, 9)]], [0.6, [sales(128000, 9)]], [1.1, [sales(262000, 9)]], [0.9, [sales(190000, 9)]]],
  scores: { C1_expenses: 22, C2_debt: 34, C3_savings: 4, C4_stability: 12 },
  history: [31, 24, 27, 15, 20],
  goals: [],
  habits: { months: 1, average: 10000, days: 6 },
};

/** Même argent qu'Afi, mais rien avant l'accord sur les SMS, un serveur en panne, très lent, ou une session refusée après 20 secondes. « libre » s'est inscrit sans compte bancaire. */
const PEOPLE = {
  afi,
  koffi,
  awa,
  libre: { ...koffi, name: "Sena Libre", noBank: true, waitsForSms: true, goals: [] },
  vide: { ...afi, name: "Nouveau Compte", waitsForSms: true, goals: [] },
  panne: { ...afi, name: "Serveur En Panne", broken: true },
  lent: { ...afi, name: "Réseau Lent", delay: 3000 },
  expire: { ...afi, name: "Session Courte", expiresAfter: 20_000 },
};
for (const [id, person] of Object.entries(PEOPLE)) {
  person.id = id;
  person.ready = !person.waitsForSms;
}

/** Une adresse inconnue ouvre Afi. */
export const personOf = (contact = "") => PEOPLE[String(contact).split("@")[0].toLowerCase()] ?? afi;

export const userOf = ({ id, name, noBank }) => ({
  id: `u-${id}`,
  bankCustomerId: noBank ? undefined : `c-${id}`,
  name,
  username: name.split(" ")[0],
  email: `${id}@example.com`,
  phone: "+228 90 00 00 00",
  createdAt: "2026-01-10T09:00:00Z",
});
