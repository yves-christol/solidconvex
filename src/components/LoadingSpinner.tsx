import { Component, Show, JSX } from 'solid-js';

export type LoadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type LoadingVariant = 'spinner' | 'dots' | 'pulse' | 'bars';

interface LoadingSpinnerProps {
  size?: LoadingSize;
  variant?: LoadingVariant;
  color?: string;
  text?: string;
  fullScreen?: boolean;
  className?: string;
  children?: JSX.Element;
}

/**
 * Reusable loading spinner component with multiple variants and sizes
 * for consistent loading states across the application.
 */
const LoadingSpinner: Component<LoadingSpinnerProps> = (props) => {
  // Size configurations
  const getSizeClasses = (size: LoadingSize) => {
    switch (size) {
      case 'xs':
        return { spinner: 'h-4 w-4', text: 'text-xs', container: 'space-y-2' };
      case 'sm':
        return { spinner: 'h-5 w-5', text: 'text-sm', container: 'space-y-2' };
      case 'md':
        return { spinner: 'h-8 w-8', text: 'text-base', container: 'space-y-3' };
      case 'lg':
        return { spinner: 'h-12 w-12', text: 'text-lg', container: 'space-y-4' };
      case 'xl':
        return { spinner: 'h-16 w-16', text: 'text-xl', container: 'space-y-6' };
      default:
        return { spinner: 'h-8 w-8', text: 'text-base', container: 'space-y-3' };
    }
  };

  const sizeClasses = getSizeClasses(props.size || 'md');
  const colorClass = props.color || 'text-blue-600';

  // Spinner variants
  const SpinnerVariant = () => (
    <div class="relative">
      <div class={`animate-spin rounded-full border-4 border-gray-200 ${sizeClasses.spinner}`}>
        <div class={`absolute inset-0 rounded-full border-4 border-transparent border-t-current ${colorClass}`}></div>
      </div>
      <div class={`absolute inset-0 flex items-center justify-center`}>
        <div class={`h-2 w-2 rounded-full animate-pulse ${colorClass.replace('text-', 'bg-')}`}></div>
      </div>
    </div>
  );

  const DotsVariant = () => (
    <div class="flex justify-center space-x-1">
      <div class={`h-2 w-2 rounded-full animate-bounce ${colorClass.replace('text-', 'bg-')}`}></div>
      <div class={`h-2 w-2 rounded-full animate-bounce ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0.1s"></div>
      <div class={`h-2 w-2 rounded-full animate-bounce ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0.2s"></div>
    </div>
  );

  const PulseVariant = () => (
    <div class="relative">
      <div class={`rounded-full animate-ping ${colorClass.replace('text-', 'bg-')} opacity-75 ${sizeClasses.spinner}`}></div>
      <div class={`absolute inset-0 rounded-full ${colorClass.replace('text-', 'bg-')} ${sizeClasses.spinner}`}></div>
    </div>
  );

  const BarsVariant = () => (
    <div class="flex justify-center space-x-1">
      <div class={`w-1 h-6 animate-pulse ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0s"></div>
      <div class={`w-1 h-6 animate-pulse ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0.1s"></div>
      <div class={`w-1 h-6 animate-pulse ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0.2s"></div>
      <div class={`w-1 h-6 animate-pulse ${colorClass.replace('text-', 'bg-')}`} style="animation-delay: 0.3s"></div>
    </div>
  );

  const renderVariant = () => {
    switch (props.variant) {
      case 'dots':
        return <DotsVariant />;
      case 'pulse':
        return <PulseVariant />;
      case 'bars':
        return <BarsVariant />;
      default:
        return <SpinnerVariant />;
    }
  };

  const LoadingContent = () => (
    <div class={`flex flex-col items-center justify-center ${sizeClasses.container} ${props.className || ''}`}>
      {renderVariant()}
      
      <Show when={props.text}>
        <p class={`font-medium text-gray-600 ${sizeClasses.text} text-center`} aria-live="polite">
          {props.text}
        </p>
      </Show>
      
      <Show when={props.children}>
        <div class="text-center">
          {props.children}
        </div>
      </Show>
    </div>
  );

  return (
    <Show 
      when={props.fullScreen} 
      fallback={<LoadingContent />}
    >
      <div class="fixed inset-0 bg-white bg-opacity-75 backdrop-blur-sm flex items-center justify-center z-50">
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <LoadingContent />
        </div>
      </div>
    </Show>
  );
};

export default LoadingSpinner;