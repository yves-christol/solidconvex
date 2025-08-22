import { Component, JSX } from 'solid-js';
import { Router } from '@solidjs/router';
import { render, RenderResult } from '@solidjs/testing-library';
import { ConvexAuthProvider } from '../../auth/AuthContext';
import { mockUser, mockConvexClient, setupConvexMocks } from '../mocks/convex';

interface TestWrapperProps {
  children: JSX.Element;
  initialRoute?: string;
}

// Test wrapper component that provides auth context and routing
export const TestWrapper: Component<TestWrapperProps> = (props) => {
  return (
    <Router>
      <ConvexAuthProvider>
        {props.children}
      </ConvexAuthProvider>
    </Router>
  );
};

// Render component with auth context
export const renderWithAuth = (
  component: () => JSX.Element,
  options: { initialRoute?: string } = {}
): RenderResult => {
  setupConvexMocks();
  
  return render(() => (
    <TestWrapper initialRoute={options.initialRoute}>
      {component()}
    </TestWrapper>
  ));
};

// Mock authenticated state
export const mockAuthenticatedState = () => {
  mockConvexClient.query.mockImplementation((api) => {
    if (api.toString().includes('getAuthStatus')) {
      return Promise.resolve({ user: mockUser });
    }
    return Promise.resolve(null);
  });
};

// Mock unauthenticated state
export const mockUnauthenticatedState = () => {
  mockConvexClient.query.mockImplementation((api) => {
    if (api.toString().includes('getAuthStatus')) {
      return Promise.resolve({ user: null });
    }
    return Promise.resolve(null);
  });
};

// Mock loading state
export const mockLoadingState = () => {
  mockConvexClient.query.mockImplementation(() => {
    return new Promise(() => {}); // Never resolves
  });
};

// Mock error state
export const mockErrorState = (error: string = 'Test error') => {
  mockConvexClient.query.mockImplementation(() => {
    return Promise.reject(new Error(error));
  });
};