import { Component, Show, createMemo } from 'solid-js';
import { A, useLocation } from '@solidjs/router';
import { useAuth } from '../auth';
import { AuthButton } from './';

interface NavigationProps {
  className?: string;
}

const Navigation: Component<NavigationProps> = (props) => {
  const auth = useAuth();
  const location = useLocation();
  
  const isAuthenticated = createMemo(() => auth.isAuthenticated());
  const currentPath = createMemo(() => location.pathname);

  // Helper function to determine if a link is active
  const isActivePath = (path: string) => currentPath() === path;

  // Base link classes
  const baseLinkClasses = "inline-flex items-center px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-105";
  const activeLinkClasses = "bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 shadow-md";
  const inactiveLinkClasses = "text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:shadow-md";

  const getLinkClasses = (path: string) => {
    const isActive = isActivePath(path);
    return `${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`;
  };

  return (
    <nav class={`bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 sticky top-0 z-50 ${props.className || ''}`}>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div class="flex items-center">
            <A href="/" class="flex items-center space-x-3 group">
              <div class="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg group-hover:shadow-xl transition-all duration-200 group-hover:scale-110">
                <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
                </svg>
              </div>
              <div class="hidden sm:block">
                <span class="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Convex + SolidJS
                </span>
                <div class="text-xs text-gray-500 font-medium">
                  Modern Boilerplate
                </div>
              </div>
            </A>
          </div>

          {/* Navigation Links */}
          <div class="hidden md:flex items-center space-x-1">
            {/* Public Links */}
            <A href="/" class={getLinkClasses('/')}>
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              Home
            </A>

            {/* Protected Links - Only show when authenticated */}
            <Show when={isAuthenticated()}>
              <A href="/dashboard" class={getLinkClasses('/dashboard')}>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
                Dashboard
              </A>
              
              <A href="/profile" class={getLinkClasses('/profile')}>
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
                Profile
              </A>
            </Show>
          </div>

          {/* Auth Button */}
          <div class="flex items-center">
            <AuthButton showUserInfo={true} />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <Show when={true}>
          <div class="md:hidden border-t border-gray-200 pt-4 pb-3">
            <div class="space-y-1">
              <A 
                href="/" 
                class={`block px-3 py-2 text-base font-medium ${isActivePath('/') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'} rounded-md`}
              >
                Home
              </A>
              
              <Show when={isAuthenticated()}>
                <A 
                  href="/dashboard" 
                  class={`block px-3 py-2 text-base font-medium ${isActivePath('/dashboard') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'} rounded-md`}
                >
                  Dashboard
                </A>
                
                <A 
                  href="/profile" 
                  class={`block px-3 py-2 text-base font-medium ${isActivePath('/profile') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'} rounded-md`}
                >
                  Profile
                </A>
              </Show>
            </div>
          </div>
        </Show>
      </div>
    </nav>
  );
};

export default Navigation;