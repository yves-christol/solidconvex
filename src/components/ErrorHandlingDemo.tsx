import { Component, createSignal, Show } from 'solid-js';
import { ErrorDisplay, LoadingSpinner, ToastProvider, useToast } from './';
import { useAsyncOperation } from '../hooks';

/**
 * Demo component showcasing comprehensive error handling and loading states
 */
const ErrorHandlingDemo: Component = () => {
  const toast = useToast();
  const asyncOp = useAsyncOperation();
  const [selectedDemo, setSelectedDemo] = createSignal<string>('');

  // Simulate different types of operations
  const simulateSuccess = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.showSuccess('Operation completed successfully!');
    return 'Success result';
  };

  const simulateNetworkError = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    throw new Error('Network connection failed. Please check your internet connection.');
  };

  const simulateValidationError = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    throw new Error('Validation failed: Email format is invalid');
  };

  const simulateAuthError = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    throw new Error('Authentication failed. Please sign in again.');
  };

  const simulateExpiredLink = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    throw new Error('Magic link has expired. Please request a new one.');
  };

  const simulateServiceUnavailable = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    throw new Error('Service temporarily unavailable. Please try again later.');
  };

  const runDemo = async (demoType: string) => {
    setSelectedDemo(demoType);
    
    let operation: () => Promise<any>;
    
    switch (demoType) {
      case 'success':
        operation = simulateSuccess;
        break;
      case 'network':
        operation = simulateNetworkError;
        break;
      case 'validation':
        operation = simulateValidationError;
        break;
      case 'auth':
        operation = simulateAuthError;
        break;
      case 'expired':
        operation = simulateExpiredLink;
        break;
      case 'service':
        operation = simulateServiceUnavailable;
        break;
      default:
        return;
    }

    await asyncOp.execute(operation, {
      loadingKey: demoType,
      onSuccess: (result) => {
        console.log('Demo completed:', result);
      },
      onError: (error) => {
        console.error('Demo error:', error);
      }
    });
  };

  const demoButtons = [
    { key: 'success', label: 'Success Operation', color: 'bg-green-600 hover:bg-green-700' },
    { key: 'network', label: 'Network Error', color: 'bg-red-600 hover:bg-red-700' },
    { key: 'validation', label: 'Validation Error', color: 'bg-yellow-600 hover:bg-yellow-700' },
    { key: 'auth', label: 'Auth Error', color: 'bg-purple-600 hover:bg-purple-700' },
    { key: 'expired', label: 'Expired Link', color: 'bg-orange-600 hover:bg-orange-700' },
    { key: 'service', label: 'Service Error', color: 'bg-gray-600 hover:bg-gray-700' }
  ];

  return (
    <div class="max-w-4xl mx-auto p-6 space-y-8">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          Error Handling & Loading States Demo
        </h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          This demo showcases the comprehensive error handling and loading state management 
          system. Try different scenarios to see how errors are handled and displayed.
        </p>
      </div>

      {/* Demo Controls */}
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Demo Controls</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {demoButtons.map(button => (
            <button
              onClick={() => runDemo(button.key)}
              disabled={asyncOp.isLoading(button.key)}
              class={`
                relative px-4 py-3 rounded-lg text-white font-medium transition-all duration-200
                ${button.color} disabled:opacity-50 disabled:cursor-not-allowed
                transform hover:scale-105 disabled:hover:scale-100
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
              `}
            >
              <Show 
                when={!asyncOp.isLoading(button.key)}
                fallback={
                  <LoadingSpinner
                    size="xs"
                    variant="spinner"
                    color="text-white"
                  />
                }
              >
                {button.label}
              </Show>
            </button>
          ))}
        </div>
      </div>

      {/* Loading State Display */}
      <Show when={asyncOp.isAnyLoading()}>
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div class="flex items-center space-x-3">
            <LoadingSpinner size="sm" variant="spinner" color="text-blue-600" />
            <div>
              <h3 class="text-lg font-semibold text-blue-900">Operation in Progress</h3>
              <p class="text-blue-700">
                Running demo: <span class="font-medium">{selectedDemo()}</span>
              </p>
            </div>
          </div>
        </div>
      </Show>

      {/* Error Display */}
      <Show when={asyncOp.error()}>
        <ErrorDisplay
          error={asyncOp.error()}
          type={asyncOp.errorType()}
          onRetry={asyncOp.retry}
          onDismiss={asyncOp.clearError}
          retryText="Retry Operation"
          dismissText="Clear Error"
        />
      </Show>

      {/* Loading Variants Showcase */}
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Loading Spinner Variants</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="text-center space-y-3">
            <h3 class="font-medium text-gray-700">Spinner</h3>
            <LoadingSpinner size="md" variant="spinner" text="Loading..." />
          </div>
          <div class="text-center space-y-3">
            <h3 class="font-medium text-gray-700">Dots</h3>
            <LoadingSpinner size="md" variant="dots" text="Loading..." />
          </div>
          <div class="text-center space-y-3">
            <h3 class="font-medium text-gray-700">Pulse</h3>
            <LoadingSpinner size="md" variant="pulse" text="Loading..." />
          </div>
          <div class="text-center space-y-3">
            <h3 class="font-medium text-gray-700">Bars</h3>
            <LoadingSpinner size="md" variant="bars" text="Loading..." />
          </div>
        </div>
      </div>

      {/* Toast Demo */}
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Toast Notifications</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => toast.showSuccess('Success message!')}
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Success Toast
          </button>
          <button
            onClick={() => toast.showError('Error message!')}
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Error Toast
          </button>
          <button
            onClick={() => toast.showWarning('Warning message!')}
            class="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Warning Toast
          </button>
          <button
            onClick={() => toast.showInfo('Info message!')}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Info Toast
          </button>
        </div>
      </div>

      {/* Usage Instructions */}
      <div class="bg-gray-50 rounded-xl p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Usage Instructions</h2>
        <div class="prose prose-sm text-gray-700">
          <ul class="space-y-2">
            <li><strong>Success Operation:</strong> Demonstrates successful async operation with toast notification</li>
            <li><strong>Network Error:</strong> Shows network connectivity error handling</li>
            <li><strong>Validation Error:</strong> Displays form validation error patterns</li>
            <li><strong>Auth Error:</strong> Shows authentication failure handling</li>
            <li><strong>Expired Link:</strong> Demonstrates magic link expiration error</li>
            <li><strong>Service Error:</strong> Shows service unavailability error handling</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ErrorHandlingDemo;