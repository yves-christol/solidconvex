import { Component, createSignal, createEffect, onCleanup, Show } from 'solid-js';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastData {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
  persistent?: boolean;
}

interface ToastProps extends ToastData {
  onClose: (id: string) => void;
}

/**
 * Individual toast component with auto-dismiss and manual close functionality
 */
const Toast: Component<ToastProps> = (props) => {
  const [isVisible, setIsVisible] = createSignal(true);
  const [isExiting, setIsExiting] = createSignal(false);

  // Auto-dismiss timer
  createEffect(() => {
    if (!props.persistent && props.duration !== 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, props.duration || 5000);

      onCleanup(() => clearTimeout(timer));
    }
  });

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      props.onClose(props.id);
    }, 300); // Animation duration
  };

  const getToastConfig = (type: ToastType) => {
    switch (type) {
      case 'success':
        return {
          bgColor: 'from-green-50 to-emerald-50',
          borderColor: 'border-green-200',
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          titleColor: 'text-green-900',
          textColor: 'text-green-800',
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          )
        };
      case 'error':
        return {
          bgColor: 'from-red-50 to-pink-50',
          borderColor: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800',
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          )
        };
      case 'warning':
        return {
          bgColor: 'from-amber-50 to-orange-50',
          borderColor: 'border-amber-200',
          iconBg: 'bg-amber-100',
          iconColor: 'text-amber-600',
          titleColor: 'text-amber-900',
          textColor: 'text-amber-800',
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          )
        };
      case 'info':
        return {
          bgColor: 'from-blue-50 to-indigo-50',
          borderColor: 'border-blue-200',
          iconBg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          titleColor: 'text-blue-900',
          textColor: 'text-blue-800',
          icon: (
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
          )
        };
    }
  };

  const config = getToastConfig(props.type);

  return (
    <Show when={isVisible()}>
      <div
        class={`
          transform transition-all duration-300 ease-in-out
          ${isExiting() ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'}
          max-w-sm w-full bg-gradient-to-r ${config.bgColor} border ${config.borderColor} rounded-xl shadow-lg pointer-events-auto
        `}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div class="p-4">
          <div class="flex items-start">
            <div class="flex-shrink-0">
              <div class={`flex items-center justify-center h-8 w-8 rounded-lg ${config.iconBg}`}>
                <div class={config.iconColor}>
                  {config.icon}
                </div>
              </div>
            </div>
            
            <div class="ml-3 w-0 flex-1">
              <Show when={props.title}>
                <p class={`text-sm font-bold ${config.titleColor}`}>
                  {props.title}
                </p>
              </Show>
              <p class={`text-sm ${config.textColor} ${props.title ? 'mt-1' : ''}`}>
                {props.message}
              </p>
            </div>
            
            <div class="ml-4 flex-shrink-0 flex">
              <button
                class={`inline-flex ${config.textColor} hover:${config.titleColor} focus:outline-none focus:${config.titleColor} transition-colors duration-200`}
                onClick={handleClose}
                aria-label="Close notification"
              >
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Show>
  );
};

export default Toast;