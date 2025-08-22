import { createSignal } from 'solid-js';
import { useErrorHandler } from './useErrorHandler';
import { useLoadingState } from './useLoadingState';

interface AsyncOperationOptions {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
  retryable?: boolean;
  loadingKey?: string;
}

interface UseAsyncOperationReturn {
  execute: <T>(operation: () => Promise<T>, options?: AsyncOperationOptions) => Promise<T | null>;
  isLoading: (key?: string) => boolean;
  isAnyLoading: () => boolean;
  error: () => string | null;
  errorType: () => any;
  clearError: () => void;
  retry: () => Promise<void>;
}

/**
 * Custom hook that combines error handling and loading states for async operations
 */
export function useAsyncOperation(): UseAsyncOperationReturn {
  const [lastOperation, setLastOperation] = createSignal<{
    fn: () => Promise<any>;
    options?: AsyncOperationOptions;
  } | null>(null);

  const errorHandler = useErrorHandler();
  const loadingState = useLoadingState();

  const execute = async <T>(
    operation: () => Promise<T>, 
    options: AsyncOperationOptions = {}
  ): Promise<T | null> => {
    const { onSuccess, onError, retryable = true, loadingKey = 'default' } = options;

    // Store operation for retry functionality
    if (retryable) {
      setLastOperation({ fn: operation, options });
    }

    try {
      errorHandler.clearError();
      
      const result = await loadingState.withLoading(operation, loadingKey);
      
      onSuccess?.(result);
      return result;
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error(String(error));
      
      errorHandler.handleError(errorObj, 'Async operation failed');
      onError?.(errorObj);
      
      return null;
    }
  };

  const retry = async () => {
    const lastOp = lastOperation();
    if (lastOp) {
      await execute(lastOp.fn, lastOp.options);
    }
  };

  return {
    execute,
    isLoading: loadingState.isLoading,
    isAnyLoading: loadingState.isAnyLoading,
    error: errorHandler.error,
    errorType: errorHandler.errorType,
    clearError: errorHandler.clearError,
    retry
  };
}