import { Component, JSX, createSignal, onMount, ErrorBoundary as SolidErrorBoundary } from 'solid-js';
import ErrorDisplay from './ErrorDisplay';

interface ErrorBoundaryProps {
  children: JSX.Element;
  fallback?: (error: Error, reset: () => void) => JSX.Element;
  onError?: (error: Error, errorInfo: any) => void;
  resetOnPropsChange?: boolean;
  resetKeys?: any[];
}

/**
 * Error boundary component that catches JavaScript errors anywhere in the child
 * component tree and displays a fallback UI instead of crashing the entire app.
 */
const ErrorBoundary: Component<ErrorBoundaryProps> = (props) => {
  const [errorCount, setErrorCount] = createSignal(0);

  // Reset function to clear error state
  const reset = () => {
    setErrorCount(prev => prev + 1);
  };

  // Default fallback UI
  const defaultFallback = (error: Error, resetFn: () => void) => (
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div class="max-w-md w-full">
        <ErrorDisplay
          error={error.message}
          type="GENERIC_ERROR"
          title="Something went wrong"
          onRetry={resetFn}
          retryText="Try Again"
          className="mb-4"
        >
          <div class="mt-3 text-xs text-gray-600">
            <details class="cursor-pointer">
              <summary class="font-medium hover:text-gray-800">Technical Details</summary>
              <pre class="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-32">
                {error.stack || error.message}
              </pre>
            </details>
          </div>
        </ErrorDisplay>
        
        <div class="text-center space-y-2">
          <p class="text-sm text-gray-600">
            If this problem persists, please contact support.
          </p>
          <button
            onClick={() => window.location.reload()}
            class="inline-flex items-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reload Page
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <SolidErrorBoundary
      fallback={(error: Error) => {
        // Call onError callback if provided
        props.onError?.(error, { errorCount: errorCount() });
        
        // Log error to console for debugging
        console.error('ErrorBoundary caught an error:', error);
        
        // Use custom fallback or default
        if (props.fallback) {
          return props.fallback(error, reset);
        }
        
        return defaultFallback(error, reset);
      }}
    >
      {props.children}
    </SolidErrorBoundary>
  );
};

export default ErrorBoundary;