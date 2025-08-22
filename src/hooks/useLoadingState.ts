import { createSignal } from 'solid-js';

interface LoadingState {
  [key: string]: boolean;
}

interface UseLoadingStateReturn {
  isLoading: (key?: string) => boolean;
  isAnyLoading: () => boolean;
  setLoading: (loading: boolean, key?: string) => void;
  withLoading: <T>(fn: () => Promise<T>, key?: string) => Promise<T>;
  getLoadingKeys: () => string[];
}

/**
 * Custom hook for managing loading states
 */
export function useLoadingState(): UseLoadingStateReturn {
  const [loadingState, setLoadingState] = createSignal<LoadingState>({});

  const isLoading = (key: string = 'default') => {
    return loadingState()[key] || false;
  };

  const isAnyLoading = () => {
    return Object.values(loadingState()).some(loading => loading);
  };

  const setLoading = (loading: boolean, key: string = 'default') => {
    setLoadingState(prev => ({
      ...prev,
      [key]: loading
    }));
  };

  const withLoading = async <T>(fn: () => Promise<T>, key: string = 'default'): Promise<T> => {
    try {
      setLoading(true, key);
      const result = await fn();
      return result;
    } finally {
      setLoading(false, key);
    }
  };

  const getLoadingKeys = () => {
    return Object.keys(loadingState()).filter(key => loadingState()[key]);
  };

  return {
    isLoading,
    isAnyLoading,
    setLoading,
    withLoading,
    getLoadingKeys
  };
}