import { vi } from 'vitest';

// Mock user data
export const mockUser = {
  _id: 'user123',
  email: 'test@example.com',
  name: 'Test User',
  _creationTime: Date.now(),
};

// Mock Convex client
export const mockConvexClient = {
  query: vi.fn(),
  action: vi.fn(),
  mutation: vi.fn(),
};

// Mock auth status responses
export const mockAuthStatus = {
  authenticated: { user: mockUser },
  unauthenticated: { user: null },
};

// Mock API responses
export const mockApiResponses = {
  signIn: vi.fn().mockResolvedValue(undefined),
  signOut: vi.fn().mockResolvedValue(undefined),
  getAuthStatus: vi.fn().mockResolvedValue(mockAuthStatus.unauthenticated),
};

// Setup default mocks
export const setupConvexMocks = () => {
  mockConvexClient.query.mockImplementation((api, params) => {
    if (api.toString().includes('getAuthStatus')) {
      return mockApiResponses.getAuthStatus();
    }
    return Promise.resolve(null);
  });

  mockConvexClient.action.mockImplementation((api, params) => {
    if (api.toString().includes('signIn')) {
      return mockApiResponses.signIn();
    }
    if (api.toString().includes('signOut')) {
      return mockApiResponses.signOut();
    }
    return Promise.resolve(null);
  });
};

// Reset all mocks
export const resetConvexMocks = () => {
  vi.clearAllMocks();
  setupConvexMocks();
};