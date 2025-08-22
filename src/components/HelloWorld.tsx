import { Component, Show, createMemo } from 'solid-js';
import { A } from '@solidjs/router';
import { useAuth } from '../auth';
import { AuthButton, LoadingSpinner, ErrorDisplay } from './';

const HelloWorld: Component = () => {
  const auth = useAuth();

  // Reactive computed values for better performance
  const userEmail = createMemo(() => auth.user()?.email);
  const userName = createMemo(() => auth.user()?.name);
  const isAuthenticated = createMemo(() => auth.isAuthenticated());

  return (
    <div class="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-16 min-h-[calc(100vh-4rem)]">
      <div class="max-w-lg w-full space-y-6">
        {/* Main Content Card */}
        <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 text-center backdrop-blur-sm">
          {/* Loading State */}
          <Show when={auth.isLoading()}>
            <div class="py-8">
              <LoadingSpinner
                size="lg"
                variant="spinner"
                text="Loading your experience..."
              >
                <p class="text-gray-600 text-sm sm:text-base mt-2">
                  Checking your authentication status
                </p>
              </LoadingSpinner>
            </div>
          </Show>

          {/* Authenticated User Content */}
          <Show when={!auth.isLoading() && isAuthenticated()}>
            <div class="space-y-8">
              {/* Welcome Header */}
              <div class="space-y-4">
                <div class="flex items-center justify-center">
                  <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 mb-4 shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <svg class="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                </div>
                <div class="space-y-2">
                  <h1 class="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Hello, World! 👋
                  </h1>
                  <p class="text-lg sm:text-xl text-gray-600">
                    Welcome back, <span class="font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">{userName() || userEmail()?.split('@')[0]}</span>!
                  </p>
                </div>
              </div>

              {/* User Information */}
              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 space-y-4 border border-blue-100 shadow-sm">
                <div class="flex items-center space-x-3">
                  <div class="flex items-center justify-center h-10 w-10 rounded-xl bg-blue-100">
                    <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-blue-900">Your Account</h3>
                </div>
                <div class="grid grid-cols-1 gap-3 text-sm">
                  <div class="flex items-center justify-between p-3 bg-white rounded-xl border border-blue-100">
                    <span class="font-medium text-gray-700">Email</span>
                    <span class="text-blue-700 font-mono text-xs sm:text-sm truncate max-w-[200px]" title={userEmail()}>{userEmail()}</span>
                  </div>
                  <Show when={userName()}>
                    <div class="flex items-center justify-between p-3 bg-white rounded-xl border border-blue-100">
                      <span class="font-medium text-gray-700">Name</span>
                      <span class="text-blue-700 font-medium">{userName()}</span>
                    </div>
                  </Show>
                  <div class="flex items-center justify-between p-3 bg-white rounded-xl border border-blue-100">
                    <span class="font-medium text-gray-700">Status</span>
                    <div class="flex items-center space-x-2">
                      <div class="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span class="text-green-700 font-semibold">Authenticated</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Options */}
              <div class="space-y-4">
                <div class="text-center">
                  <p class="text-sm text-gray-600 mb-1">
                    🎉 You're successfully authenticated!
                  </p>
                  <p class="text-xs text-gray-500">
                    Explore what you can do:
                  </p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <A 
                    href="/dashboard" 
                    class="group flex items-center justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                  >
                    <svg class="h-5 w-5 mr-2 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                    Dashboard
                  </A>
                  <A 
                    href="/profile" 
                    class="group flex items-center justify-center py-3 px-4 border border-gray-200 rounded-xl shadow-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105"
                  >
                    <svg class="h-5 w-5 mr-2 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    Profile
                  </A>
                </div>
              </div>

              {/* Sign Out Button */}
              <div class="pt-6 border-t border-gray-200">
                <AuthButton 
                  signOutText="Sign Out Securely" 
                  className="w-full justify-center"
                />
              </div>
            </div>
          </Show>

          {/* Unauthenticated Guest Content */}
          <Show when={!auth.isLoading() && !isAuthenticated()}>
            <div class="space-y-8">
              {/* Welcome Header */}
              <div class="space-y-4">
                <div class="flex items-center justify-center">
                  <div class="flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 mb-4 shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                    <svg class="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="space-y-2">
                  <h1 class="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Hello, World! 🌍
                  </h1>
                  <p class="text-lg sm:text-xl text-gray-600">
                    Welcome, <span class="font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">Guest</span>!
                  </p>
                </div>
              </div>

              {/* Guest Information */}
              <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 space-y-4 border border-amber-200 shadow-sm">
                <div class="flex items-center space-x-3">
                  <div class="flex items-center justify-center h-10 w-10 rounded-xl bg-amber-100">
                    <svg class="h-6 w-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-amber-900">Guest Access</h3>
                </div>
                <div class="grid grid-cols-1 gap-3 text-sm">
                  <div class="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-100">
                    <span class="font-medium text-gray-700">Status</span>
                    <div class="flex items-center space-x-2">
                      <div class="h-2 w-2 bg-amber-500 rounded-full"></div>
                      <span class="text-amber-700 font-semibold">Guest Mode</span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-100">
                    <span class="font-medium text-gray-700">Access Level</span>
                    <span class="text-amber-700 font-medium">Public Content</span>
                  </div>
                  <div class="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                    <p class="text-xs text-blue-800 font-medium text-center">
                      🚀 Sign in to unlock personalized features and protected content!
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div class="space-y-6">
                <div class="text-center space-y-2">
                  <p class="text-sm text-gray-700 font-medium">
                    Ready to unlock the full experience?
                  </p>
                  <p class="text-xs text-gray-500">
                    Sign in with your email to access personalized content and protected features.
                  </p>
                </div>
                
                {/* Sign In Button */}
                <div class="transform hover:scale-105 transition-transform duration-200">
                  <AuthButton 
                    signInText="🚀 Get Started - Sign In" 
                    className="w-full justify-center"
                  />
                </div>
              </div>

              {/* Features Preview */}
              <div class="space-y-4">
                <div class="text-center">
                  <p class="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    ✨ What you'll unlock after signing in
                  </p>
                </div>
                <div class="grid grid-cols-1 gap-3">
                  <div class="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                    <div class="flex-shrink-0">
                      <div class="flex items-center justify-center h-8 w-8 rounded-lg bg-green-100">
                        <svg class="h-5 w-5 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-semibold text-green-900">Personalized Dashboard</p>
                      <p class="text-xs text-green-700">Your own space with custom content</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                    <div class="flex-shrink-0">
                      <div class="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-100">
                        <svg class="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-semibold text-blue-900">Profile Management</p>
                      <p class="text-xs text-blue-700">Manage your account and preferences</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                    <div class="flex-shrink-0">
                      <div class="flex items-center justify-center h-8 w-8 rounded-lg bg-purple-100">
                        <svg class="h-5 w-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-semibold text-purple-900">Secure Authentication</p>
                      <p class="text-xs text-purple-700">Magic link security with no passwords</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Show>

          {/* Error State */}
          <Show when={auth.error()}>
            <ErrorDisplay
              error={auth.error()}
              type="AUTHENTICATION_ERROR"
              title="Authentication Error"
              onDismiss={auth.clearError}
              onRetry={() => window.location.reload()}
              retryText="Refresh Page"
              className="mt-6"
            >
              <p class="text-xs text-red-700 mt-2">
                Please try refreshing the page or signing in again.
              </p>
            </ErrorDisplay>
          </Show>
        </div>

        {/* Footer */}
        <div class="text-center">
          <div class="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
            <div class="flex items-center space-x-1">
              <div class="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
              <div class="h-2 w-2 bg-purple-500 rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
              <div class="h-2 w-2 bg-pink-500 rounded-full animate-pulse" style="animation-delay: 0.4s"></div>
            </div>
            <p class="text-xs text-gray-600 font-medium">
              Convex + SolidJS Boilerplate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelloWorld;