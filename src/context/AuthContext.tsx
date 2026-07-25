import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { beneficiary, demoCredentials } from '@/data/mockData';

type AuthContextValue = {
  isAuthenticated: boolean;
  user: typeof beneficiary | null;
  login: (beneficiaryNumber: string, nationalId: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user: isAuthenticated ? beneficiary : null,
      login: async (beneficiaryNumber, nationalId) => {
        await new Promise((resolve) => setTimeout(resolve, 700));
        const valid =
          beneficiaryNumber.trim().toUpperCase() === demoCredentials.beneficiaryNumber &&
          nationalId.trim() === demoCredentials.nationalId;
        if (valid) setIsAuthenticated(true);
        return valid;
      },
      logout: () => setIsAuthenticated(false),
    }),
    [isAuthenticated],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
