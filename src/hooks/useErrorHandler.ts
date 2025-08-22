import { createSignal } from 'solid-js';
import { getErrorType, getUserFriendlyMessage, isRetryableError, logError } from '../utils/errorUtils';
import { ErrorType } from '../components/ErrorDisplay';

interface ErrorState {
  error: string | null;
  type: ErrorType | null;
  isRetryable: boolean;
}

interface UseErrorHandlerReturn {
  error: () => string | null;
  errorType: () => ErrorType | null;
  isRetryable: () => boolean;
  handleError: (error: Error | string, context?: string) => void;
  clearError: () => void;
  retryLastAction: () => Promise<void>;
}

/**
 * Custom hook for comprehensive error handling
 */
export function useErrorHandler(onRetry?: () => Promise<void>): UseErrorHandlerReturn {
  const [errorState, setErrorState] = createSignal<ErrorState>({
    error: null,
    type: null,
    isRetryable: false
  });

  const [lastRetryAction, setLastRetryAction] = createSignal<(() => Promise<void>) | null>(null);

  const handleError = (error: Error | string, context?: string) => {
    const type = getErrorType(error);
    const userFriendlyMessage = getUserFriendlyMessage(error, type);
    const retryable = isRetryableError(error);

    // Log error for debugging
    logError(error, context);

    setErrorState({
      error: userFriendlyMessage,
      type,
      isRetryable: retryable
    });

    // Store retry action if provided
    if (onRetry && retryable) {
      setLastRetryAction(() => onRetry);
    }
  };

  const clearError = () => {
    setErrorState({
      error: null,
      type: null,
      isRetryable: false
    });
    setLastRetryAction(null);
  };

  const retryLastAction = async () => {
    const retryAction = lastRetryAction();
    if (retryAction) {
      try {
        clearError();
        await retryAction();
      } catch (error) {
        handleError(error as Error, 'Retry attempt failed');
      }
    }
  };

  return {
    error: () => errorState().error,
    errorType: () => errorState().type,
    isRetryable: () => errorState().isRetryable,
    handleError,
    clearError,
    retryLastAction
  };
}