import React, { createContext, useContext } from 'react';

interface AuthContextType {
  onLogout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = (): AuthContextType | null => {
  const context = useContext(AuthContext);
  return context;
};

