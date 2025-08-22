import { Component, JSX, Show, createEffect, onMount } from 'solid-js';
import { useNavigate, useLocation } from '@solidjs/router';
import { useAuth, storeRedirectPath } from '../auth';
import { LoadingSpinner } from './';

interface ProtectedRouteProps {
  children: JSX.Element;
  fallback?: JSX.Element;
  redirectTo?: string;
}

/**
 * ProtectedRoute component that requires authentication to access its children.
 * Redirects unauthenticated users to the sign-in page while preserving the intended destination.
 * 
 * Features:
 * - Maintains intended destination for post-auth redirect
 * - Handles loading states gracefully
 * - Supports custom redirect paths
 * - Provides accessible loading indicators
 */
const ProtectedRoute: Component<ProtectedRouteProps> = (props) => {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Store the intended destination when component mounts
  onMount(() => {
    const currentPath = location.pathname + location.search;
    storeRedirectPath(currentPath);
  });

  // Handle redirect logic for unauthenticated users
  createEffect(() => {
    const isAuthenticated = auth.isAuthenticated();
    const isLoading = auth.isLoading();
    const hasError = auth.error();
    
    // Only redirect if we're not loading and user is not authenticated
    // Also check for auth errors that might indicate session expiry
    if (!isLoading && (!isAuthenticated || hasError)) {
      // Store the current path to redirect back after authentication
      const currentPath = location.pathname + location.search;
      storeRedirectPath(currentPath);
      
      // Redirect to sign-in page or custom redirect path
      const redirectPath = props.redirectTo || '/auth/signin';
      navigate(redirectPath, { replace: true });
    }
  });

  // Show loading state while checking authentication
  const LoadingFallback = () => (
    <div class="min-h-screen flex items-center justify-center bg-gray-50">
      <LoadingSpinner
        size="lg"
        variant="spinner"
        text="Checking authentication..."
      />
    </div>
  );

  // Show custom fallback or default loading while checking auth
  const renderFallback = () => {
    if (props.fallback) {
      return props.fallback;
    }
    return <LoadingFallback />;
  };

  // Show content only when authenticated and not loading
  return (
    <Show 
      when={!auth.isLoading() && auth.isAuthenticated() && !auth.error()} 
      fallback={renderFallback()}
    >
      {props.children}
    </Show>
  );
};

export default ProtectedRoute;