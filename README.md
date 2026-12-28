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
