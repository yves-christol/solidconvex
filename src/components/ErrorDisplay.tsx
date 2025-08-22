import { Component, Show, JSX } from 'solid-js';

export type ErrorType = 
  | 'INVALID_EMAIL'
  | 'MAGIC_LINK_EXPIRED' 
  | 'NETWORK_ERROR'
  | 'SERVICE_UNAVAILABLE'
  | 'UNAUTHORIZED'
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'GENERIC_ERROR';

interface ErrorDisplayProps {
  error: string | null;
  type?: ErrorType;
  title?: string;
  showIcon?: boolean;
  className?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  retryText?: string;
  dismissText?: string;
  children?: JSX.Element;
}

/**
 * Comprehensive error display component that handles various error types
 * with appropriate styling, icons, and actions.
 */
const ErrorDisplay: Component<ErrorDisplayProps> = (props) => {
  // Get error-specific configuration
  const getErrorConfig = (type: ErrorType) => {
    switch (type) {
      case 'INVALID_EMAIL':
        return {
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          ),
          bgColor: 'from-amber-50 to-orange-50',
          borderColor: 'border-amber-200',
          iconBg: 'bg-amber-100',
          iconColor: 'text-amber-600',
          titleColor: 'text-amber-900',
          textColor: 'text-amber-800',
          defaultTitle: 'Invalid Email Format'
        };
      case 'MAGIC_LINK_EXPIRED':
        return {
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          ),
          bgColor: 'from-red-50 to-pink-50',
          borderColor: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800',
          defaultTitle: 'Magic Link Expired'
        };
      case 'NETWORK_ERROR':
        return {
          icon: (
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          ),
          bgColor: 'from-orange-50 to-red-50',
          borderColor: 'border-orange-200',
          iconBg: 'bg-orange-100',
          iconColor: 'text-orange-600',
          titleColor: 'text-orange-900',
          textColor: 'text-orange-800',
          defaultTitle: 'Connection Error'
        };
      case 'SERVICE_UNAVAILABLE':
        return {
          icon: (
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          ),
          bgColor: 'from-gray-50 to-slate-50',
          borderColor: 'border-gray-200',
          iconBg: 'bg-gray-100',
          iconColor: 'text-gray-600',
          titleColor: 'text-gray-900',
          textColor: 'text-gray-800',
          defaultTitle: 'Service Unavailable'
        };
      case 'UNAUTHORIZED':
        return {
          icon: (
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          ),
          bgColor: 'from-red-50 to-pink-50',
          borderColor: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800',
          defaultTitle: 'Access Denied'
        };
      case 'VALIDATION_ERROR':
        return {
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          ),
          bgColor: 'from-yellow-50 to-amber-50',
          borderColor: 'border-yellow-200',
          iconBg: 'bg-yellow-100',
          iconColor: 'text-yellow-600',
          titleColor: 'text-yellow-900',
          textColor: 'text-yellow-800',
          defaultTitle: 'Validation Error'
        };
      case 'AUTHENTICATION_ERROR':
        return {
          icon: (
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          ),
          bgColor: 'from-red-50 to-pink-50',
          borderColor: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800',
          defaultTitle: 'Authentication Failed'
        };
      default:
        return {
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          ),
          bgColor: 'from-red-50 to-pink-50',
          borderColor: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800',
          defaultTitle: 'Error'
        };
    }
  };

  const config = getErrorConfig(props.type || 'GENERIC_ERROR');

  return (
    <Show when={props.error}>
      <div 
        class={`p-4 bg-gradient-to-r ${config.bgColor} border ${config.borderColor} rounded-xl shadow-sm ${props.className || ''}`}
        role="alert" 
        aria-live="polite"
      >
        <div class="flex items-start space-x-3">
          <Show when={props.showIcon !== false}>
            <div class="flex-shrink-0">
              <div class={`flex items-center justify-center h-8 w-8 rounded-lg ${config.iconBg}`}>
                <div class={config.iconColor}>
                  {config.icon}
                </div>
              </div>
            </div>
          </Show>
          
          <div class="flex-1 min-w-0">
            <Show when={props.title || config.defaultTitle}>
              <h3 class={`text-sm font-bold ${config.titleColor} mb-1`}>
                {props.title || config.defaultTitle}
              </h3>
            </Show>
            
            <p class={`text-sm ${config.textColor} break-words`}>
              {props.error}
            </p>
            
            <Show when={props.children}>
              <div class="mt-2">
                {props.children}
              </div>
            </Show>
            
            <Show when={props.onRetry || props.onDismiss}>
              <div class="mt-3 flex flex-col sm:flex-row gap-2">
                <Show when={props.onRetry}>
                  <button
                    onClick={props.onRetry}
                    class={`inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg ${config.textColor} bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 shadow-sm`}
                  >
                    <svg class="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {props.retryText || 'Try Again'}
                  </button>
                </Show>
                
                <Show when={props.onDismiss}>
                  <button
                    onClick={props.onDismiss}
                    class={`inline-flex items-center px-3 py-2 border border-gray-200 text-sm font-medium rounded-lg text-gray-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 shadow-sm`}
                  >
                    <svg class="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {props.dismissText || 'Dismiss'}
                  </button>
                </Show>
              </div>
            </Show>
          </div>
        </div>
      </div>
    </Show>
  );
};

export default ErrorDisplay;