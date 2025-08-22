import { Component, JSXElement } from 'solid-js';
import { Navigation } from './';

interface LayoutProps {
  children: JSXElement;
  showNavigation?: boolean;
  className?: string;
}

const Layout: Component<LayoutProps> = (props) => {
  return (
    <div class={`min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden ${props.className || ''}`}>
      {/* Animated background elements */}
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-pulse" style="animation-delay: 2s"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-200/20 to-blue-200/20 rounded-full blur-3xl animate-pulse" style="animation-delay: 4s"></div>
      </div>
      
      {/* Navigation - conditionally rendered */}
      {props.showNavigation !== false && <Navigation />}
      
      {/* Main content */}
      <main class={`relative z-10 ${props.showNavigation !== false ? 'pt-0' : ''}`}>
        {props.children}
      </main>
    </div>
  );
};

export default Layout;