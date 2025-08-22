import { Component, Show } from 'solid-js';
import { A } from '@solidjs/router';
import { useAuth, useUser, useIsAuthenticated } from '../auth';
import { AuthButton } from './';

const AuthTest: Component = () => {
  const auth = useAuth();
  const user = useUser();
  const isAuthenticated = useIsAuthenticated();

  return (
    <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md mx-auto space-y-6">
        {/* Authentication Status Card */}
        <div class="bg-white p-6 border rounded-lg shadow-sm">
          <h2 class="text-lg font-bold mb-4">Authentication Status</h2>
          <div class="space-y-2 text-sm">
            <p>Loading: <span class="font-medium">{auth.isLoading() ? 'Yes' : 'No'}</span></p>
            <p>Authenticated: <span class="font-medium">{isAuthenticated() ? 'Yes' : 'No'}</span></p>
            <p>User: <span class="font-medium">{user() ? user()!.email : 'None'}</span></p>
          </div>
        </div>

        {/* Navigation Card */}
        <div class="bg-white p-6 border rounded-lg shadow-sm">
          <h3 class="text-lg font-bold mb-4">Navigation Test</h3>
          <div class="space-y-3">
            <Show 
              when={isAuthenticated()} 
              fallback={
                <div class="space-y-3">
                  <p class="text-sm text-gray-600">
                    Sign in to access protected routes
                  </p>
                  <AuthButton />
                </div>
              }
            >
              <div class="space-y-3">
                <p class="text-sm text-gray-600">
                  You're signed in! Try accessing the protected dashboard:
                </p>
                <A 
                  href="/dashboard" 
                  class="inline-block w-full text-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                >
                  Go to Protected Dashboard
                </A>
                <AuthButton />
              </div>
            </Show>
          </div>
        </div>

        {/* Protected Route Test Info */}
        <div class="bg-blue-50 p-4 border border-blue-200 rounded-lg">
          <h4 class="text-sm font-medium text-blue-900 mb-2">Protected Route Test</h4>
          <p class="text-xs text-blue-800">
            The dashboard link above is protected. If you're not authenticated, 
            clicking it will redirect you to the sign-in page and remember 
            where you wanted to go.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthTest;