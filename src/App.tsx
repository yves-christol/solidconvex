import type { Component } from 'solid-js';
import { Suspense } from 'solid-js/web';
import { Router, Route } from '@solidjs/router';
import { ConvexAuthProvider } from './auth';
import { 
  MagicLinkForm, 
  AuthCallback, 
  ProtectedRoute, 
  DashboardDemo,
  ProfileDemo,
  AuthTest,
  HelloWorld,
  Layout,
  ErrorBoundary,
  ToastProvider,
  LoadingSpinner,
  ErrorHandlingDemo
} from './components';

// Loading fallback component
const LoadingFallback: Component = () => (
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
    <LoadingSpinner
      size="lg"
      variant="spinner"
      text="Loading..."
    >
      <p class="text-sm text-gray-500 mt-2">Please wait while we load the application</p>
    </LoadingSpinner>
  </div>
);

const App: Component = () => {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        console.error('Application Error:', error, errorInfo);
        // Here you could send error reports to a service like Sentry
      }}
    >
      <ToastProvider position="top-right" maxToasts={5}>
        <ConvexAuthProvider>
          <Router root={(props) => (
            <Suspense fallback={<LoadingFallback />}>
              {props.children}
            </Suspense>
          )}>
        {/* Public Routes */}
        <Route path="/" component={() => (
          <Layout>
            <HelloWorld />
          </Layout>
        )} />
        
        {/* Authentication Routes - No navigation for clean auth flow */}
        <Route path="/auth/signin" component={() => (
          <Layout showNavigation={false}>
            <MagicLinkForm />
          </Layout>
        )} />
        <Route path="/auth/callback" component={() => (
          <Layout showNavigation={false}>
            <AuthCallback />
          </Layout>
        )} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" component={() => (
          <Layout>
            <ProtectedRoute>
              <DashboardDemo />
            </ProtectedRoute>
          </Layout>
        )} />
        <Route path="/profile" component={() => (
          <Layout>
            <ProtectedRoute>
              <ProfileDemo />
            </ProtectedRoute>
          </Layout>
        )} />
        
        {/* Development/Testing Routes */}
        <Route path="/test" component={() => (
          <Layout>
            <AuthTest />
          </Layout>
        )} />
        <Route path="/error-demo" component={() => (
          <Layout>
            <ErrorHandlingDemo />
          </Layout>
        )} />
        
        {/* Catch-all route for 404 */}
        <Route path="/*all" component={() => (
          <Layout>
            <div class="flex items-center justify-center px-4 py-16">
              <div class="max-w-md w-full text-center">
                <div class="bg-white rounded-xl shadow-lg p-8">
                  <div class="flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mx-auto mb-4">
                    <svg class="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                  </div>
                  <h1 class="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
                  <p class="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
                  <a 
                    href="/" 
                    class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                    </svg>
                    Go Home
                  </a>
                </div>
              </div>
            </div>
          </Layout>
        )} />
          </Router>
        </ConvexAuthProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
};

export default App;
