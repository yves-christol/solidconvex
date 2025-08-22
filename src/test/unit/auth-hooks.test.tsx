import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, waitFor } from '@solidjs/testing-library';
import { useAuth, useUser, useIsAuthenticated, useAuthError } from '../../auth/AuthContext';
import { 
  mockUser, 
  mockConvexClient, 
  resetConvexMocks,
  mockAuthenticatedState,
  mockUnauthenticatedState,
  mockErrorState 
} from '../mocks/convex';
import { TestWrapper } from '../utils/auth-test-utils';

describe('Authentication Hooks', () => {
  beforeEach(() => {
    resetConvexMocks();
  });

  describe('useAuth', () => {
    it('should throw error when used outside provider', () => {
      expect(() => {
        renderHook(() => useAuth());
      }).toThrow('useAuth must be used within a ConvexAuthProvider');
    });

    it('should provide auth context when used within provider', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBeDefined();
        expect(typeof result().signOut).toBe('function');
        expect(typeof result().sendMagicLink).toBe('function');
        expect(typeof result().clearError).toBe('function');
      });
    });

    it('should handle authenticated state', async () => {
      mockAuthenticatedState();
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isAuthenticated()).toBe(true);
        expect(result().user()).toEqual(mockUser);
        expect(result().isLoading()).toBe(false);
        expect(result().error()).toBeNull();
      });
    });

    it('should handle unauthenticated state', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isAuthenticated()).toBe(false);
        expect(result().user()).toBeNull();
        expect(result().isLoading()).toBe(false);
        expect(result().error()).toBeNull();
      });
    });

    it('should handle error state', async () => {
      const errorMessage = 'Authentication failed';
      mockErrorState(errorMessage);
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isAuthenticated()).toBe(false);
        expect(result().user()).toBeNull();
        expect(result().isLoading()).toBe(false);
        expect(result().error()).toBe(errorMessage);
      });
    });

    it('should send magic link successfully', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isLoading()).toBe(false);
      });

      const email = 'test@example.com';
      await result().sendMagicLink(email);

      expect(mockConvexClient.action).toHaveBeenCalledWith(
        'auth.signIn',
        {
          provider: 'email',
          params: { email, flow: 'signIn' }
        }
      );
    });

    it('should handle magic link send error', async () => {
      mockUnauthenticatedState();
      const errorMessage = 'Failed to send magic link';
      mockConvexClient.action.mockRejectedValueOnce(new Error(errorMessage));
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isLoading()).toBe(false);
      });

      await expect(result().sendMagicLink('test@example.com')).rejects.toThrow(errorMessage);
      
      await waitFor(() => {
        expect(result().error()).toBe(errorMessage);
      });
    });

    it('should sign out successfully', async () => {
      mockAuthenticatedState();
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isAuthenticated()).toBe(true);
      });

      await result().signOut();

      expect(mockConvexClient.action).toHaveBeenCalledWith('auth.signOut', {});
    });

    it('should handle sign out error', async () => {
      mockAuthenticatedState();
      const errorMessage = 'Failed to sign out';
      mockConvexClient.action.mockRejectedValueOnce(new Error(errorMessage));
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().isAuthenticated()).toBe(true);
      });

      await expect(result().signOut()).rejects.toThrow(errorMessage);
      
      await waitFor(() => {
        expect(result().error()).toBe(errorMessage);
      });
    });

    it('should clear error', async () => {
      mockErrorState('Test error');
      
      const { result } = renderHook(() => useAuth(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result().error()).toBe('Test error');
      });

      result().clearError();

      await waitFor(() => {
        expect(result().error()).toBeNull();
      });
    });
  });

  describe('useUser', () => {
    it('should return user when authenticated', async () => {
      mockAuthenticatedState();
      
      const { result } = renderHook(() => useUser(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toEqual(mockUser);
      });
    });

    it('should return null when unauthenticated', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useUser(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBeNull();
      });
    });
  });

  describe('useIsAuthenticated', () => {
    it('should return true when authenticated', async () => {
      mockAuthenticatedState();
      
      const { result } = renderHook(() => useIsAuthenticated(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBe(true);
      });
    });

    it('should return false when unauthenticated', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useIsAuthenticated(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBe(false);
      });
    });
  });

  describe('useAuthError', () => {
    it('should return error when present', async () => {
      const errorMessage = 'Test error';
      mockErrorState(errorMessage);
      
      const { result } = renderHook(() => useAuthError(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBe(errorMessage);
      });
    });

    it('should return null when no error', async () => {
      mockUnauthenticatedState();
      
      const { result } = renderHook(() => useAuthError(), {
        wrapper: TestWrapper,
      });

      await waitFor(() => {
        expect(result()).toBeNull();
      });
    });
  });
});