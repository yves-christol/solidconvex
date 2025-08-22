// Export all authentication-related components and hooks
export {
  ConvexAuthProvider,
  useAuth,
  useUser,
  useIsAuthenticated,
  useAuthError,
  type User,
  type AuthContextValue,
} from './AuthContext';

// Export route utilities
export {
  getStoredRedirectPath,
  storeRedirectPath,
  clearStoredRedirectPath,
  getPostAuthRedirectPath,
  isProtectedPath,
  isSafeRedirectPath,
} from './routeUtils';