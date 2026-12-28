// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// Limites décidées dans docs/mizan.md. On compte le code, pas les lignes vides ni les commentaires.
const maxLines = (level, max) => ({
  'max-lines': [level, { max, skipBlankLines: true, skipComments: true }],
});
const REFAIT = ['features', 'components/ui', 'components/brand', 'motion', 'theme', 'hooks', 'lib'];
const inFolders = (pattern) => REFAIT.map((folder) => `${folder}/**/${pattern}`);

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'android/*', 'ios/*', '.expo/*', 'components/brand/art/*'],
  },
  // Anciens écrans : un avertissement, jusqu'à leur refonte.
  { files: ['**/*.{ts,tsx}'], rules: maxLines('warn', 200) },
  { files: inFolders('*.{ts,tsx}'), rules: { ...maxLines('error', 200), 'no-console': 'error' } },
  { files: inFolders('*.tsx'), rules: maxLines('error', 150) },
  { files: inFolders('use*.ts'), rules: maxLines('error', 120) },
  {
    files: ['app/(auth)/*.tsx', 'app/mfa-verify.tsx'],
    ignores: ['**/_layout.tsx'],
    rules: maxLines('error', 20),
  },
  // Pas encore refaits. Retirer une ligne d'ici quand le fichier passe au nouveau style.
  {
    files: ['components/ui/CustomAlert.tsx', 'components/ui/select.tsx', 'components/ui/BiometricGate.tsx', 'hooks/useNetworkStatus.ts', 'hooks/useBiometricGate.ts'],
    rules: { ...maxLines('warn', 200), 'no-console': 'warn' },
  },
]);
