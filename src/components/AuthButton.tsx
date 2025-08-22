import { Component, createSignal, Show } from 'solid-js';
import { useNavigate } from '@solidjs/router';
import { useAuth } from '../auth';
import { LoadingSpinner } from './';

interface AuthButtonProps {
  className?: string;
  signInText?: string;
  signOutText?: string;
  showUserInfo?: boolean;
  onSignInClick?: () => void;
  onSignOutSuccess?: () => void;
  onSignOutError?: (error: string) => void;
}

const AuthButton: Component<AuthButtonProps> = (props) => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [isSigningOut, setIsSigningOut] = createSignal(false);

  // Handle sign in button click
  const handleSignIn = () => {
    if (props.onSignInClick) {
      props.onSignInClick();
    } else {
      // Store current location for redirect after sign in
      const currentPath = window.location.pathname + window.location.search;
      if (currentPath !== '/auth/signin' && currentPath !== '/auth/callback') {
        localStorage.setItem('auth_redirect_to', currentPath);
      }
      navigate('/auth/signin');
    }
  };

  // Handle sign out button click
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      await auth.signOut();
      props.onSignOutSuccess?.();
      // Navigate to home page after successful sign out
      navigate('/', { replace: true });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to sign out';
      props.onSignOutError?.(errorMessage);
      console.error('Sign out failed:', error);
    } finally {
      setIsSigningOut(false);
    }
  };

  // Base button classes
  const baseButtonClasses = "inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:hover:scale-100 shadow-lg";

  return (
    <div class={`flex items-center space-x-3 ${props.className || ''}`}>
      <Show when={auth.isAuthenticated()}>
        {/* User info (optional) */}
        <Show when={props.showUserInfo && auth.user()}>
          <div class="flex items-center space-x-3">
            <div class="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
              <span class="text-sm font-bold text-white">
                {auth.user()?.email?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div class="hidden sm:block">
              <p class="text-sm font-semibold text-gray-800">
                {auth.user()?.name || auth.user()?.email?.split('@')[0]}
              </p>
              <p class="text-xs text-gray-500 truncate max-w-[150px]" title={auth.user()?.email}>
                {auth.user()?.email}
              </p>
            </div>
          </div>
        </Show>

        {/* Sign out button */}
        <button
          onClick={handleSignOut}
          disabled={isSigningOut() || auth.isLoading()}
          class={`${baseButtonClasses} text-gray-700 bg-white hover:bg-gray-50 border-gray-200 focus:ring-blue-500 hover:border-gray-300`}
        >
          <Show 
            when={!isSigningOut() && !auth.isLoading()} 
            fallback={
              <LoadingSpinner
                size="xs"
                variant="spinner"
                color="text-gray-600"
                text="Signing out..."
              />
            }
          >
            <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {props.signOutText || 'Sign Out'}
          </Show>
        </button>
      </Show>

      <Show when={!auth.isAuthenticated()}>
        {/* Sign in button */}
        <button
          onClick={handleSignIn}
          disabled={auth.isLoading()}
          class={`${baseButtonClasses} text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:ring-blue-500`}
        >
          <Show 
            when={!auth.isLoading()} 
            fallback={
              <LoadingSpinner
                size="xs"
                variant="spinner"
                color="text-white"
                text="Loading..."
              />
            }
          >
            <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            {props.signInText || 'Sign In'}
          </Show>
        </button>
      </Show>
    </div>
  );
};

export default AuthButton;