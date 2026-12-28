import { createContext, use, useCallback, useEffect, useState, type ReactNode } from "react";
import { setSessionLostHandler } from "@/services/api";
import { getMfaToken, setMfaToken } from "@/services/storage";
import type { LoginDto, User } from "@/types/auth";
import * as authApi from "../api";
import { closeSession, openSession, replaceUser, restoreSession, type Credentials, type StoredSession } from "./session";

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  /** Adresse en attente du second code, sinon null. */
  mfaContact: string | null;
  /** Renvoie "mfa" quand un second code est demandé. */
  login: (credentials: LoginDto) => Promise<"done" | "mfa">;
  loginWithMfa: (code: string) => Promise<void>;
  /** Ouvre la session avec les jetons reçus, par exemple à la fin de l'inscription. */
  signIn: (credentials: Credentials) => Promise<void>;
  /** Après un changement accepté par le serveur, par exemple un compte bancaire relié. */
  updateUser: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  /** Vrai quand la session a été refusée, pour l'expliquer à la connexion. */
  lost: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    restoreSession().then(setSession);
  }, []);

  const signIn = useCallback(async (credentials: Credentials) => {
    await openSession(credentials);
    setSession({ user: credentials.user, mfaContact: null });
  }, []);

  const login = useCallback(
    async (credentials: LoginDto) => {
      const res = await authApi.login(credentials);
      if (res.mfaRequired && res.mfaToken) {
        await setMfaToken(res.mfaToken, credentials.contact);
        setSession({ user: null, mfaContact: credentials.contact });
        return "mfa";
      }
      await signIn(res);
      return "done";
    },
    [signIn],
  );

  const loginWithMfa = useCallback(
    async (code: string) => {
      const mfaToken = await getMfaToken();
      if (!mfaToken) throw new Error("Session expirée. Recommencez la connexion.");
      await signIn(await authApi.loginWithMfa({ mfaToken, code }));
    },
    [signIn],
  );

  const updateUser = useCallback(async (user: User) => {
    await replaceUser(user);
    setSession({ user, mfaContact: null });
  }, []);

  const end = useCallback(async (lost: boolean) => {
    await closeSession();
    setSession({ user: null, mfaContact: null, lost });
  }, []);
  const logout = useCallback(() => end(false), [end]);

  useEffect(() => {
    setSessionLostHandler(() => void end(true));
    return () => setSessionLostHandler(() => {});
  }, [end]);

  const value: AuthContextValue = {
    user: session?.user ?? null,
    isLoading: session === null,
    isAuthenticated: !!session?.user,
    mfaContact: session?.mfaContact ?? null,
    login,
    loginWithMfa,
    signIn,
    updateUser,
    logout,
    lost: session?.lost ?? false,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error("useAuth doit être utilisé dans AuthProvider");
  return value;
}
