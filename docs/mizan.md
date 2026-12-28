# Mizan : ce sur quoi on se met d'accord

Maquettes : https://claude.ai/artifact/WGCgEXrD15QANRp2ZuYu2H

## Animations

| Outil | Décision | Pour quoi |
|---|---|---|
| Reanimated 4 | **Base, déjà installé** | Balance, logo, cauris, entrées, appuis, chiffres, feuilles |
| Gesture Handler | **Base, déjà installé** | Glisser, balayer, réordonner dans le défi des cauris |
| Transitions natives | **Base, déjà là** | Passage d'un écran à l'autre |
| Skia | **Plus tard**, au premier graphique qu'on suit au doigt | Courbe des dépenses mois par mois |
| Rive | **En attente** d'un fichier `.riv` | Personnage ou illustration d'accueil, si un designer en dessine |
| Lottie | **Non** | Même rôle que Rive. Un seul des deux |

### Les mouvements de Mizan
- **La balance** (signature) : les objets tombent dans les plateaux, le fléau oscille puis montre qui pèse le plus. Elle bouge avec les vrais montants.
- **L'ouverture de l'app** (`features/launch`) : le M se dessine pendant le chargement, ses deux coupes se posent, il grandit et l'app s'ouvre à travers sa coupe. Le M n'oscille pas.
- **L'onboarding** (`features/onboarding`) : le M s'ouvre en balance puis se referme. Fonds clairs et voisins, jamais de saut de contraste. Les couleurs et les textes suivent le doigt avec un léger retard.
- **Le cauri** : il se retourne quand la réponse est révélée.
- **Le montant principal** : il défile une fois, en 0,9 s. Un seul par écran.
- **Une ligne touchée** (`PressableRow`) : s'assombrit d'un bord à l'autre et recule à peine. Un bouton (`PressableScale`) s'enfonce puis revient.
- **Une feuille** (`components/ui/Sheet`) : monte du bas, suit le doigt, se ferme en glissant. Pour un détail (`DetailSheet`) ou une question ; une saisie garde sa page.
- **Les onglets** : l'écran glisse un peu du côté choisi, l'icône s'enfonce.
- **Le verrou** (`features/lock`) : même décor que l'ouverture, il grandit en s'effaçant.
- **Les listes** : montée de 14 points, en cascade, sur les 6 premières lignes. Les blocs d'un écran entrent un par un (`Cascade`).
- **Les barres** (`Bar`) : se remplissent une fois, quand elles arrivent à l'écran (`useSeen`).
- **La courbe du solde** (`features/home/components/BalanceTrend`) : se trace du 1er du mois à aujourd'hui, puis suit le doigt jour par jour.
- **Un versement** (`FillingBox`) : une pièce tombe et le niveau monte.
- **L'attente** (`Skeleton`) : la forme de l'écran à venir. **La panne** (`LoadFailed`) : dit que rien n'est perdu et propose de réessayer. On ne montre jamais « rien » quand on ne sait pas.

| On va vers | Transition (`motion/navigation.ts`) |
|---|---|
| Le détail d'une dépense, d'un objectif | `detail`, vient de la droite |
| Saisie, versement, nouvel objectif, défi | `task`, monte du bas |
| Compte créé, première pesée, objectif atteint | `moment`, fondu |
| Un autre onglet | `shift`, léger glissement |
| Le détail d'une ligne, une confirmation | feuille, on ne quitte pas l'écran |

## Où va quoi

```
app/                    routes seulement : une ligne qui renvoie vers un écran
features/<sujet>/       tout ce qui ne sert qu'à un sujet (auth, onboarding...)
  screens/              assemble des composants, avec un fichier X.styles.ts à côté
  components/           morceaux d'écran de ce sujet
  hooks/                état et actions : c'est ici qu'on appelle le serveur
  api.ts                appels au serveur
  validation.ts         règles de saisie
components/ui/          boutons, champs, gabarits d'écran, partagés partout
components/brand/       logo, balance, cauri animés
components/brand/art/   dessins générés, ne pas modifier à la main
theme/                  couleurs, polices, espacements
motion/                 durées, ressorts, entrées, transitions, vibrations
hooks/  lib/            aides partagées par plusieurs sujets
assets/brand/           SVG et PNG : logo, cauris, objets, motifs, icônes de l'app
scripts/brand/          génère les dessins : python3 scripts/brand/build.py
app/lab.tsx             écran d'essai, en développement seulement
```

| Fichier | Limite (sans les lignes vides ni les commentaires) |
|---|---|
| Route | 20 lignes |
| Hook | 120 lignes |
| Écran, composant | 150 lignes |
| Tout le reste | 200 lignes |

`npm run check` contrôle les types, les limites et le code copié. Les anciens écrans donnent un avertissement jusqu'à leur refonte ; la liste des exceptions est dans `eslint.config.js`.

Règles :
- Un grand bloc de couleur va d'un bord à l'autre, sans arrondi (`block` dans `theme/layout.ts`). L'arrondi est réservé à ce qu'on touche : boutons, champs, choix, feuilles.
- Aucune couleur, police, durée ou courbe écrite en dur dans un écran.
- Une responsabilité par fichier. Un écran n'appelle jamais le serveur : il passe par un hook.
- Rien en double : ce qui sert à deux sujets monte dans `components/ui`, `hooks` ou `lib`.
- `StyleSheet` et `theme/` seulement. Pas de `className` dans les nouveaux écrans.
- Jamais de `console.log` dans le nouveau code : un numéro de compte ou un code ne doit pas finir dans les journaux.
- Noms de code en anglais, textes affichés en français simple.

## Quel cauri, où

| Dessin | Usage |
|---|---|
| `Cowrie` | Réponse gagnée, à partir de 32 points |
| `CowrieBack` | Réponse pas encore révélée |
| `CowrieEmpty` | Place à remplir dans le collier |
| `CowrieGold` | Défi réussi en entier, rare |
| `CowrieBudget`, `CowrieSavings`, `CowrieCredit` | Thème du parcours |
| `CowrieMini` | Moins de 32 points |
| `CowrieOutline` | Icône d'onglet ou de liste |
| `CowrieOnInk` | Sur fond bleu nuit |

Un cauri est une récompense, jamais de l'argent : il ne remplace pas « F » et ne s'échange pas.

## Ordre de travail
1. **Socle** : boutons, champs, gabarits d'écran. Fait. Lignes, sections et barre d'onglets : fait avec l'accueil.
2. **Ouverture, onboarding, inscription, connexion**. Fait, essayé sur téléphone avec un faux serveur.
3. **SMS** : écran d'explication, filtre, saisie à la main, réglages. Fait, essayé sur émulateur avec de faux SMS.
4. **Accueil et dépenses**. Fait. Le plafond d'une catégorie (`/cap/[category]`) reste dans le téléphone et ne juge que le mois en cours. Restent la liste des opérations d'une catégorie et la correction d'une opération : le serveur ne donne pas encore les opérations par catégorie.
5. **Équilibre et plan d'action**. Fait. Les coches du plan restent dans le téléphone, le serveur n'a pas de place pour elles.
6. **Objectifs**. Fait : créer, modifier, supprimer, noter un versement. Restent l'historique des versements et l'ajustement automatique des rythmes, que le serveur ne permet pas.
7. **Apprendre et défi des cauris**. Fait.
8. **Profil, sécurité, aide, notifications, mois par mois**. Fait, essayé sur émulateur. Impossibles sans le serveur : modifier ses informations, appareils connectés, télécharger ou effacer ses données.
9. **Thème clair partout**. Fait. Les fichiers et paquets de l'ancienne app sont supprimés.
10. **Relier un compte bancaire depuis le profil** (`/bank`). Fait côté app, essayé sur émulateur avec le faux serveur. Le vrai serveur doit suivre (voir plus bas).
11. **Contrôles automatiques et page de présentation**. Fait : `.github/workflows/` et `site/`.

### Écrans dessinés dans Claude Design et pas encore codés
| Écran | Ce qui bloque |
|---|---|
| Liste des opérations d'une catégorie, corriger une opération | Le serveur ne donne pas les opérations par catégorie |
| Ajuster les apports | Le serveur ne permet pas de changer l'apport mensuel |
| Appareils connectés, effacer mes données | Pas d'adresse sur le serveur |
| Hors ligne avec les derniers chiffres | À décider : il faut les garder chiffrés |
| Éligibilité et produits (4 écrans) | Prévus après la première version |

Le dessin « Revenus » est réuni avec « Mois par mois » (`/analyse`) : barres, « D'où il vient » et mois creux.
Remplacés par le téléphone : « Envoyer un message » ouvre la messagerie, « Défier un proche » ouvre le partage.

## Décidé
- Le numéro de compte est facultatif à l'inscription : une adresse email suffit. Sans lui, `User.bankCustomerId` est absent et les chiffres sont demandés avec `User.id` (`useCustomerId`).
- Le nom affiché devient « Mizan ». L'identifiant Android `com.joankeli.OraApp` et le lien `oraapp://` restent : les changer crée une autre application et touche Firebase et EAS.
- La branche `corrections` est fusionnée dans `dev`.
- L'éligibilité aux crédits vient après la première version.
- La page de présentation est dans `site/`, sans outil de construction, et vise GitHub Pages. Elle ne cite aucune banque et n'annonce pas de téléchargement tant que l'app n'est pas publiée.
- Le serveur envoie un lien par email pour créer le mot de passe : l'inscription suit le serveur.

## D'où viennent les chiffres (`features/sources`)
- **Accord d'abord** : `/sms` explique, puis Android demande. Sans accord dans l'app, rien n'est lu, même si Android l'autorise déjà. L'accord vaut pour une personne, source par source (banque, mobile money).
- **Trois filtres** : 1. Android ne renvoie que les expéditeurs de `config/sms-senders.ts` ; 2. `sms/filter.ts` écarte les codes et les messages sans montant ; 3. cinq champs seulement partent au serveur. Tests : `npm test`.
- **Changer les expéditeurs** : tout est dans `config/sms-senders.ts`, avec le mode d'emploi. `npm test` refuse un nom trop court ou un numéro de personne.
- **Pas de renvoi** : chaque expéditeur retient la date de son dernier message envoyé. Un nom ajouté repart de six mois.
- **À confirmer avant la mise en ligne** : les vrais noms d'expéditeurs de la banque et des opérateurs, pays par pays. Un nom absent de la liste n'est pas lu.
- **Sans SMS** : trois montants saisis à la main, gardés dans le téléphone.
- L'alerte « Il manquera X F » (`features/home/forecast.ts`) part du dernier solde et des prélèvements des 14 prochains jours, sans compter de nouveau revenu.

## Fin de session et verrou
- Les jetons et l'identité sont dans le coffre chiffré du téléphone (`services/vault.ts`), jamais dans `AsyncStorage`. Les anciennes valeurs en clair y sont déplacées une fois, puis effacées.
- Sans session, seules les pages publiques listées dans `SessionGuard` s'ouvrent, même par un lien.
- `SessionGuard` ramène à la connexion dès que la session se ferme, voulue ou refusée par le serveur. Un refus est expliqué : « Votre session est finie ». Une coupure de réseau ne déconnecte personne.
- La déconnexion coupe d'abord les alertes, puis la session, puis vide les chiffres en mémoire.
- `LockGate` couvre l'app et ses feuilles. Aucune notification ne s'affiche par-dessus.
- À vérifier avec la banque : `config/support.ts` (téléphone, email) et `features/account/content.ts` (texte de confidentialité).

## À faire côté serveur
- **Inscription sans numéro de compte** (l'app est prête, elle échouera tant que le serveur exige `accountNumber`) :
  - `POST /auth/register` avec `{ contact, contactType }` envoie le code et répond `verify_otp` ; avec `{ contact, otp }`, il envoie le lien et répond `link_sent`.
  - `POST /auth/resend-otp` accepte `{ contact }`.
  - `/analytics/:id/...` accepte l'identifiant de la personne connectée quand elle n'a pas de `bankCustomerId`, et refuse celui de quelqu'un d'autre.
  - `/sms/sync` range les opérations d'une personne sans `bankCustomerId`.
- **Relier un compte bancaire plus tard** (`/bank`, session ouverte obligatoire) :
  - `POST /auth/bank-account` avec `{ accountNumber }` envoie un code **au contact que la banque connaît, jamais à l'email de Mizan**, et répond `{ sentTo }`, déjà masqué (`a•••@example.com`).
  - `POST /auth/bank-account/verify` avec `{ accountNumber, otp }` relie le compte et répond `{ user }` avec son `bankCustomerId`.
  - Refuser un compte déjà relié à quelqu'un d'autre, et limiter les essais : sans limite, on pourrait chercher des numéros valides.
  - Rattacher au nouveau `bankCustomerId` les opérations et les objectifs déjà enregistrés sous `User.id`, sinon la personne perd ses chiffres.
- Garder l'historique des versements d'un objectif : aujourd'hui l'app ne peut que remplacer `currentAmount`.
- Accepter les SMS par petits lots sur `/sms/sync` : l'app n'envoie plus que les nouveaux.
- Le lien `https://app.orabank.ci/auth/set-password` reçu par email s'ouvre dans le navigateur, pas dans l'app, tant que le site ne publie pas `/.well-known/assetlinks.json` avec `com.joankeli.OraApp` et l'empreinte de signature. En attendant, l'email peut contenir `oraapp://set-password?token=...`.

- Donner les opérations d'une catégorie : le détail d'une dépense en dépend.
- Permettre de changer l'apport mensuel d'un objectif, ses informations personnelles, et de voir ses appareils connectés.
- Permettre de télécharger et de supprimer ses données.

## Ce qui manque (revue du 28 décembre 2026)
**Avant la mise en ligne**
- Essayer avec le vrai serveur, sur de vrais téléphones Android et sur iPhone.
- Les vrais noms d'expéditeurs des SMS (`config/sms-senders.ts`), le contact du service client et le texte de confidentialité, validés par la banque.
- Être prévenu des plantages chez les gens (rien n'est branché).

**À décider**
- iPhone : Apple interdit de lire les SMS. Seule la saisie à la main y marche.
- Hors connexion : rien n'est gardé, donc un démarrage sans réseau n'affiche aucun chiffre. Garder les derniers chiffres demande de les chiffrer.
- Les notifications reçues restent en clair dans le téléphone jusqu'à la déconnexion.

**Dans le code**
- Des fonctions de l'ancienne app ne servent plus (dettes, revenus, historique des quiz) dans `queries/` et `services/`.
- Quatre anciens fichiers dépassent la limite : `services/analytics.ts`, `services/api.tsx`, `queries/useAnalysis.ts`, `types/analytics/index.ts`.
- Les tests couvrent les calculs, pas les écrans.

## Pour essayer
- `npm run mock` : le début de l'email choisit la personne (`scripts/mock/people.mjs`).
- `oraapp:///replay` : déconnecte et rejoue tout depuis l'ouverture (développement seulement).
- `oraapp:///lab` : dessins et mouvements.
