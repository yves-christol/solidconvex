import { Component, For, createSignal, createContext, useContext, JSX } from 'solid-js';
import Toast, { ToastData, ToastType } from './Toast';

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, options?: Partial<ToastData>) => void;
  showSuccess: (message: string, options?: Partial<ToastData>) => void;
  showError: (message: string, options?: Partial<ToastData>) => void;
  showWarning: (message: string, options?: Partial<ToastData>) => void;
  showInfo: (message: string, options?: Partial<ToastData>) => void;
  clearToasts: () => void;
}

const ToastContext = createContext<ToastContextValue>();

interface ToastProviderProps {
  children: JSX.Element;
  maxToasts?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

/**
 * Toast provider that manages toast notifications throughout the application
 */
export const ToastProvider: Component<ToastProviderProps> = (props) => {
  const [toasts, setToasts] = createSignal<ToastData[]>([]);
  const maxToasts = props.maxToasts || 5;

  // Generate unique ID for toasts
  const generateId = () => `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Add a new toast
  const showToast = (message: string, type: ToastType = 'info', options: Partial<ToastData> = {}) => {
    const newToast: ToastData = {
      id: generateId(),
      type,
      message,
      duration: 5000,
      ...options
    };

    setToasts(prev => {
      const updated = [newToast, ...prev];
      // Limit the number of toasts
      return updated.slice(0, maxToasts);
    });
  };

  // Convenience methods for different toast types
  const showSuccess = (message: string, options: Partial<ToastData> = {}) => {
    showToast(message, 'success', options);
  };

  const showError = (message: string, options: Partial<ToastData> = {}) => {
    showToast(message, 'error', { duration: 7000, ...options });
  };

  const showWarning = (message: string, options: Partial<ToastData> = {}) => {
    showToast(message, 'warning', { duration: 6000, ...options });
  };

  const showInfo = (message: string, options: Partial<ToastData> = {}) => {
    showToast(message, 'info', options);
  };

  // Remove a specific toast
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  // Clear all toasts
  const clearToasts = () => {
    setToasts([]);
  };

  // Get position classes
  const getPositionClasses = () => {
    switch (props.position || 'top-right') {
      case 'top-right':
        return 'top-4 right-4';
      case 'top-left':
        return 'top-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      default:
        return 'top-4 right-4';
    }
  };

  const contextValue: ToastContextValue = {
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    clearToasts
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {props.children}
      
      {/* Toast Container */}
      <div 
        class={`fixed ${getPositionClasses()} z-50 pointer-events-none`}
        aria-live="polite"
        aria-label="Notifications"
      >
        <div class="flex flex-col space-y-3">
          <For each={toasts()}>
            {(toast) => (
              <Toast
                {...toast}
                onClose={removeToast}
              />
            )}
          </For>
        </div>
      </div>
    </ToastContext.Provider>
  );
};

/**
 * Hook to use toast notifications
 */
export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export default ToastProvider;