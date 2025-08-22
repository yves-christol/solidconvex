import { Component, createSignal, createEffect, Show } from 'solid-js';
import { useNavigate, useSearchParams } from '@solidjs/router';
import { ConvexClient } from 'convex/browser';
import { api } from '../../convex/_generated/api';
import { getPostAuthRedirectPath } from '../auth';
import { ErrorDisplay, LoadingSpinner } from './';

interface AuthCallbackProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const AuthCallback: Component<AuthCallbackProps> = (props) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = createSignal(true);
  const [error, setError] = createSignal<string | null>(null);
  const [success, setSuccess] = createSignal(false);

  // Convex client instance
  const convex = new ConvexClient(import.meta.env.VITE_CONVEX_URL);

  // Process the magic link callback
  createEffect(async () => {
    const code = Array.isArray(searchParams.code) ? searchParams.code[0] : searchParams.code;
    const state = Array.isArray(searchParams.state) ? searchParams.state[0] : searchParams.state;
    const error_description = Array.isArray(searchParams.error_description) ? searchParams.error_description[0] : searchParams.error_description;
    const error_code = Array.isArray(searchParams.error) ? searchParams.error[0] : searchParams.error;

    // Handle error cases from the callback URL
    if (error_code || error_description) {
      const errorMessage = error_description || 'Authentication failed';
      setError(errorMessage);
      setIsProcessing(false);
      props.onError?.(errorMessage);
      return;
    }

    // Check if we have the required parameters
    if (!code) {
      const errorMessage = 'Invalid magic link - missing authentication code';
      setError(errorMessage);
      setIsProcessing(false);
      props.onError?.(errorMessage);
      return;
    }

    try {
      setIsProcessing(true);
      setError(null);

      // Use Convex Auth to handle the callback
      await convex.action(api.auth.signIn, {
        provider: "email",
        params: { 
          code,
          ...(state && { state })
        }
      });

      setSuccess(true);
      props.onSuccess?.();

      // Redirect to the intended destination or home page
      const redirectTo = getPostAuthRedirectPath('/');
      
      // Small delay to show success state before redirecting
      setTimeout(() => {
        navigate(redirectTo, { replace: true });
      }, 1500);

    } catch (err) {
      console.error('Authentication callback error:', err);
      
      let errorMessage = 'Authentication failed';
      
      if (err instanceof Error) {
        // Handle specific error cases
        if (err.message.includes('expired')) {
          errorMessage = 'Magic link has expired. Please request a new one.';
        } else if (err.message.includes('invalid')) {
          errorMessage = 'Invalid magic link. Please request a new one.';
        } else {
          errorMessage = err.message;
        }
      }
      
      setError(errorMessage);
      props.onError?.(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  });

  return (
    <div class="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-16 min-h-screen">
      <div class="max-w-md w-full">
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 text-center">
          <Show when={isProcessing()}>
            <div class="py-8">
              <LoadingSpinner
                size="lg"
                variant="spinner"
                text="Signing you in..."
              >
                <p class="text-gray-600 text-sm sm:text-base mt-2">
                  Please wait while we securely verify your magic link
                </p>
              </LoadingSpinner>
            </div>
          </Show>

          <Show when={success()}>
            <div class="flex flex-col items-center space-y-6 py-8">
              <div class="relative">
                <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg">
                  <svg class="h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div class="absolute -top-2 -right-2 h-6 w-6 bg-green-500 rounded-full flex items-center justify-center animate-ping">
                  <div class="h-3 w-3 bg-green-400 rounded-full"></div>
                </div>
              </div>
              <div class="space-y-3 text-center">
                <h2 class="text-2xl sm:text-3xl font-bold text-gray-900">
                  Welcome back! 🎉
                </h2>
                <p class="text-green-700 font-semibold">
                  Successfully signed in!
                </p>
                <p class="text-gray-600 text-sm">
                  Redirecting you to your destination...
                </p>
              </div>
            </div>
          </Show>

          <Show when={error()}>
            <div class="py-8 space-y-6">
              <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-red-400 to-pink-500 shadow-lg mx-auto">
                <svg class="h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              
              <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
                Authentication Failed
              </h2>
              
              <ErrorDisplay
                error={error()}
                type="MAGIC_LINK_EXPIRED"
                title="Magic Link Error"
              />
              
              <div class="w-full space-y-3">
                <button
                  onClick={() => navigate('/auth/signin', { replace: true })}
                  class="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                >
                  <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                  </svg>
                  Request New Magic Link
                </button>
                <button
                  onClick={() => navigate('/', { replace: true })}
                  class="w-full flex justify-center items-center py-3 px-6 border border-gray-200 rounded-xl shadow-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                >
                  <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                  </svg>
                  Go to Home
                </button>
              </div>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
};

export default AuthCallback;