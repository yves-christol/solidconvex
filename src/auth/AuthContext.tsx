import { createContext, useContext, createSignal, createEffect, onCleanup, JSX } from 'solid-js';
import { ConvexClient } from 'convex/browser';
import { api } from '../../convex/_generated/api';

// Types for authentication state
export interface User {
  _id: string;
  email: string;
  name?: string;
  _creationTime: number;
}

export interface AuthContextValue {
  user: () => User | null;
  isLoading: () => boolean;
  isAuthenticated: () => boolean;
  error: () => string | null;
  signOut: () => Promise<void>;
  sendMagicLink: (email: string) => Promise<void>;
  clearError: () => void;
}

// Create the authentication context
const AuthContext = createContext<AuthContextValue>();

// Convex client instance
const convex = new ConvexClient(import.meta.env.VITE_CONVEX_URL);

interface ConvexAuthProviderProps {
  children: JSX.Element;
}

export function ConvexAuthProvider(props: ConvexAuthProviderProps) {
  const [user, setUser] = createSignal<User | null>(null);
  const [isLoading, setIsLoading] = createSignal(true);
  const [error, setError] = createSignal<string | null>(null);

  // Reactive computed values
  const isAuthenticated = () => user() !== null;

  // Function to clear error state
  const clearError = () => setError(null);

  // Function to send magic link
  const sendMagicLink = async (email: string) => {
    try {
      setError(null);
      setIsLoading(true);
      // Use Convex Auth's signIn action for magic links
      await convex.action(api.auth.signIn, {
        provider: "email",
        params: { email, flow: "signIn" }
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send magic link';
      setError(errorMessage);
      console.error('Failed to send magic link:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Function to sign out
  const signOut = async () => {
    try {
      setError(null);
      setIsLoading(true);
      // Clear local state immediately for responsive UI
      setUser(null);
      // Use Convex Auth's signOut action
      await convex.action(api.auth.signOut, {});
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign out';
      setError(errorMessage);
      console.error('Failed to sign out:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Check authentication status on mount and set up subscription
  createEffect(() => {
    let intervalId: NodeJS.Timeout | undefined;

    const checkAuthStatus = async () => {
      try {
        const authStatus = await convex.query(api.authHelpers.getAuthStatus, {});
        setUser(authStatus?.user || null);
        setError(null);
        setIsLoading(false);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to check authentication status';
        setError(errorMessage);
        console.error('Failed to check auth status:', err);
        setUser(null);
        setIsLoading(false);
      }
    };

    // Initial auth check
    setIsLoading(true);
    checkAuthStatus();

    // Set up periodic auth status checking
    // This ensures we stay in sync with auth state changes
    intervalId = setInterval(checkAuthStatus, 5000); // Check every 5 seconds

    onCleanup(() => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    });
  });

  const contextValue: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated,
    error,
    signOut,
    sendMagicLink,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {props.children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within a ConvexAuthProvider');
  }
  return context;
}

// Convenience hooks for specific auth properties
export function useUser() {
  const auth = useAuth();
  return auth.user;
}

export function useIsAuthenticated() {
  const auth = useAuth();
  return auth.isAuthenticated;
}

export function useAuthError() {
  const auth = useAuth();
  return auth.error;
}