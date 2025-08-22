import { Component, createSignal, Show } from 'solid-js';
import { useAuth } from '../auth';
import { ErrorDisplay, LoadingSpinner } from './';

interface MagicLinkFormProps {
  onSuccess?: () => void;
  className?: string;
}

const MagicLinkForm: Component<MagicLinkFormProps> = (props) => {
  const auth = useAuth();
  const [email, setEmail] = createSignal('');
  const [isSubmitting, setIsSubmitting] = createSignal(false);
  const [showSuccess, setShowSuccess] = createSignal(false);
  const [validationError, setValidationError] = createSignal<string | null>(null);

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle form submission
  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    
    const emailValue = email().trim();
    
    // Clear previous states
    setValidationError(null);
    setShowSuccess(false);
    auth.clearError();

    // Validate email format
    if (!emailValue) {
      setValidationError('Email is required');
      return;
    }

    if (!validateEmail(emailValue)) {
      setValidationError('Please enter a valid email address');
      return;
    }

    try {
      setIsSubmitting(true);
      await auth.sendMagicLink(emailValue);
      setShowSuccess(true);
      setEmail(''); // Clear form on success
      props.onSuccess?.();
    } catch (error) {
      // Error is handled by auth context
      console.error('Magic link request failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div class="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <div class={`w-full max-w-md ${props.className || ''}`}>
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
          {/* Header */}
          <div class="text-center mb-8">
            <div class="flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mx-auto mb-6 shadow-lg">
              <svg class="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Welcome back</h1>
            <p class="text-gray-600 text-sm sm:text-base">Enter your email to receive a secure magic link</p>
          </div>
      <form onSubmit={handleSubmit} class="space-y-6" novalidate>
        <div class="space-y-2">
          <label for="email" class="block text-sm font-semibold text-gray-800">
            Email Address
          </label>
          <div class="relative">
            <input
              id="email"
              type="email"
              value={email()}
              onInput={(e) => setEmail(e.currentTarget.value)}
              placeholder="you@example.com"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-200 text-base"
              disabled={isSubmitting() || auth.isLoading()}
              required
              autocomplete="email"
              aria-describedby={validationError() || auth.error() ? "email-error" : undefined}
              aria-invalid={!!(validationError() || auth.error())}
            />
            <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
              </svg>
            </div>
          </div>
          
          {/* Error Messages */}
          <Show when={validationError()}>
            <ErrorDisplay
              error={validationError()}
              type="VALIDATION_ERROR"
              onDismiss={() => setValidationError(null)}
              className="mt-2"
            />
          </Show>
          
          <Show when={auth.error()}>
            <ErrorDisplay
              error={auth.error()}
              type="AUTHENTICATION_ERROR"
              onDismiss={auth.clearError}
              onRetry={() => {
                auth.clearError();
                const emailValue = email().trim();
                if (emailValue && validateEmail(emailValue)) {
                  handleSubmit(new Event('submit'));
                }
              }}
              className="mt-2"
            />
          </Show>
        </div>

        <button
          type="submit"
          disabled={isSubmitting() || auth.isLoading()}
          class="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100"
        >
          <Show 
            when={!isSubmitting() && !auth.isLoading()} 
            fallback={
              <LoadingSpinner
                size="sm"
                variant="spinner"
                color="text-white"
                text="Sending magic link..."
              />
            }
          >
            <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
            Send Magic Link
          </Show>
        </button>
      </form>

      {/* Success Message */}
      <Show when={showSuccess()}>
        <div class="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl shadow-sm" role="alert" aria-live="polite">
          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0">
              <div class="flex items-center justify-center h-8 w-8 rounded-full bg-green-100">
                <svg class="h-5 w-5 text-green-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-green-900 mb-1">
                Magic link sent successfully! ✨
              </h3>
              <p class="text-sm text-green-800">
                Check your email for a secure magic link to sign in. The link will expire in 15 minutes for your security.
              </p>
            </div>
          </div>
        </div>
      </Show>

      {/* Footer */}
      <div class="mt-8 text-center space-y-2">
        <p class="text-sm text-gray-600">
          Don't have an account? No problem! 
        </p>
        <p class="text-xs text-gray-500">
          Just enter your email and we'll create a secure account for you automatically.
        </p>
      </div>
    </div>
  </div>
</div>
  );
};

export default MagicLinkForm;