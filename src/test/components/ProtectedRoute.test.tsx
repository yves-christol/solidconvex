import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@solidjs/testing-library';
import ProtectedRoute from '../../components/ProtectedRoute';
import { 
  renderWithAuth, 
  mockAuthenticatedState, 
  mockUnauthenticatedState, 
  mockLoadingState,
  mockErrorState 
} from '../utils/auth-test-utils';

// Mock router
const mockNavigate = vi.fn();
const mockLocation = {
  pathname: '/dashboard',
  search: '?tab=settings',
};

vi.mock('@solidjs/router', async () => {
  const actual = await vi.importActual('@solidjs/router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => mockLocation,
  };
});

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigate.mockClear();
    localStorage.clear();
  });

  describe('when authenticated', () => {
    beforeEach(() => {
      mockAuthenticatedState();
    });

    it('should render children when authenticated', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(screen.getByText('Protected Content')).toBeInTheDocument();
      });
    });

    it('should not redirect when authenticated', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(screen.getByText('Protected Content')).toBeInTheDocument();
      });
      
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should store current path on mount', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard?tab=settings');
      });
    });
  });

  describe('when unauthenticated', () => {
    beforeEach(() => {
      mockUnauthenticatedState();
    });

    it('should redirect to sign in page', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/auth/signin', { replace: true });
      });
    });

    it('should not render children when unauthenticated', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
      
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('should redirect to custom path when specified', async () => {
      const customRedirect = '/custom-signin';
      
      renderWithAuth(() => (
        <ProtectedRoute redirectTo={customRedirect}>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(customRedirect, { replace: true });
      });
    });

    it('should store current path for post-auth redirect', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard?tab=settings');
      });
    });
  });

  describe('when loading', () => {
    beforeEach(() => {
      mockLoadingState();
    });

    it('should show loading spinner', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      expect(screen.getByText(/checking authentication/i)).toBeInTheDocument();
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('should not redirect while loading', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should show custom fallback when provided', async () => {
      const customFallback = <div>Custom Loading...</div>;
      
      renderWithAuth(() => (
        <ProtectedRoute fallback={customFallback}>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      expect(screen.getByText('Custom Loading...')).toBeInTheDocument();
      expect(screen.queryByText(/checking authentication/i)).not.toBeInTheDocument();
    });
  });

  describe('when auth error occurs', () => {
    beforeEach(() => {
      mockErrorState('Authentication failed');
    });

    it('should redirect to sign in on auth error', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/auth/signin', { replace: true });
      });
    });

    it('should not render children on auth error', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalled();
      });
      
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('should store current path even on error', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard?tab=settings');
      });
    });
  });

  describe('path handling', () => {
    beforeEach(() => {
      mockUnauthenticatedState();
    });

    it('should handle paths without search params', async () => {
      mockLocation.pathname = '/profile';
      mockLocation.search = '';
      
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/profile');
      });
    });

    it('should handle root path', async () => {
      mockLocation.pathname = '/';
      mockLocation.search = '';
      
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/');
      });
    });

    it('should handle complex search params', async () => {
      mockLocation.pathname = '/dashboard';
      mockLocation.search = '?tab=settings&view=detailed&sort=name';
      
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      await waitFor(() => {
        expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard?tab=settings&view=detailed&sort=name');
      });
    });
  });

  describe('accessibility', () => {
    beforeEach(() => {
      mockLoadingState();
    });

    it('should have proper loading state accessibility', async () => {
      renderWithAuth(() => (
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      ));
      
      const loadingElement = screen.getByText(/checking authentication/i);
      expect(loadingElement).toBeInTheDocument();
      
      // The loading spinner should be accessible
      expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument();
    });
  });
});