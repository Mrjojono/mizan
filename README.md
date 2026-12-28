# Mizan

Mizan, « la balance », montre ce qui entre et ce qui sort de votre argent, et ce qui vous attend. L'app lit les SMS de la banque et du mobile money, avec votre accord. Elle s'appelait OraApp.

Expo 54, React Native, TypeScript, React Query, Zustand, Reanimated.

## Lancer

```bash
npm install --legacy-peer-deps
npx expo run:android --device   # première fois, ou après un changement natif
npx expo start --dev-client     # ensuite
```

L'adresse du serveur vient de `EXPO_PUBLIC_API_URL`, dans un fichier `.env` jamais publié.

Sans serveur, un faux répond avec des chiffres d'exemple et jette les SMS sans les lire :

```bash
npm run mock
adb reverse tcp:4545 tcp:4545
EXPO_PUBLIC_API_URL=http://127.0.0.1:4545 npx expo start --dev-client
```

Tous les mots de passe marchent, sauf `faux` et `mfa` (double vérification). Le début de l'email choisit la personne :

| Email | Ce qu'on voit |
|---|---|
| `afi@…` ou un autre | Un mois serré, il va manquer de l'argent |
| `koffi@…` | Un mois confortable |
| `awa@…` | Un compte à découvert |
| `libre@…` | Une personne inscrite sans numéro de compte, qui peut le relier depuis son profil |
| `vide@…` | Rien avant l'accord sur les SMS |
| `panne@…` | Le serveur ne répond pas |
| `lent@…` | Trois secondes d'attente partout |
| `expire@…` | Session refusée après 20 secondes |

Une opération arrive en direct 20 secondes après la connexion.

## Contrôler

`npm run check` : types, règles de code, code copié et tests. GitHub lance les mêmes à chaque envoi sur `dev` et `main` (`.github/workflows/check.yml`).

## Page de présentation

Elle est dans `site/` : une page, une feuille de style, un script. Pour la voir :

```bash
npx serve site
```

Un envoi sur `dev` qui touche `site/` la met en ligne avec GitHub Pages (`.github/workflows/site.yml`). Adresse : https://mrjojono.github.io/mizan/

## Se repérer

- `docs/mizan.md` : organisation du code, animations, règles et décisions.
- `config/sms-senders.ts` : les expéditeurs de SMS que l'app a le droit de lire.
- `config/support.ts` : téléphone et email du service client.
