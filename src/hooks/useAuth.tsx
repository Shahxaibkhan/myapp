import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types/profile';

interface AuthContextType extends AuthState {
  signUp: (email: string, password: string, name: string) => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const AUTH_STORAGE_KEY = 'myapp_auth';
const USERS_STORAGE_KEY = 'myapp_users';

interface StoredUser {
  id: string;
  email: string;
  name: string;
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  // Load auth state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAuthState({
          user: parsed.user,
          isAuthenticated: true,
        });
      } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
  }, []);

  const getUsers = (): StoredUser[] => {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  };

  const saveUsers = (users: StoredUser[]) => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  const signUp = async (email: string, password: string, name: string): Promise<boolean> => {
    const users = getUsers();
    
    // Check if user already exists
    if (users.some(u => u.email === email)) {
      return false;
    }

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      email,
      name,
      password, // In real app, this would be hashed
    };

    users.push(newUser);
    saveUsers(users);

    // Auto sign-in after signup
    const user: User = { id: newUser.id, email: newUser.email, name: newUser.name };
    setAuthState({ user, isAuthenticated: true });
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }));

    return true;
  };

  const signIn = async (email: string, password: string): Promise<boolean> => {
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);

    if (!found) {
      return false;
    }

    const user: User = { id: found.id, email: found.email, name: found.name };
    setAuthState({ user, isAuthenticated: true });
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }));

    return true;
  };

  const signOut = () => {
    setAuthState({ user: null, isAuthenticated: false });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ ...authState, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
