const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ACCOUNT_LENGTH = 10;
export const CODE_LENGTH = 6;

/** Garde les chiffres seulement : certains claviers ajoutent des espaces ou des tirets. */
export const onlyDigits = (text: string) => text.replace(/[^0-9]/g, "");

export const isEmail = (text: string) => EMAIL.test(text.trim());

/** Mêmes règles que le serveur. */
export const PASSWORD_RULES = [
  { label: "8 caractères au moins", test: (p: string) => p.length >= 8 },
  { label: "Une minuscule et une majuscule", test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { label: "Un chiffre", test: (p: string) => /\d/.test(p) },
  { label: "Un signe, comme ! ou #", test: (p: string) => /[^a-zA-Z\d]/.test(p) },
] as const;

export const isStrongPassword = (password: string) => PASSWORD_RULES.every((rule) => rule.test(password));

/** « afi@example.com » devient « a•••@example.com ». */
export const maskEmail = (email: string) => email.replace(/^(.)[^@]*(@.*)$/, "$1•••$2");
