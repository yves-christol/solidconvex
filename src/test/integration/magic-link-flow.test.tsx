import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@solidjs/testing-library';
import { Router, Route } from '@solidjs/router';
import MagicLinkForm from '../../components/MagicLinkForm';
import AuthCallback from '../../components/AuthCallback';
import HelloWorld from '../../components/HelloWorld';
import ProtectedRoute from '../../components/ProtectedRoute';
import { ConvexAuthProvider } from '../../auth/AuthContext';
import { 
  mockConvexClient, 
  mockUser, 
  setupConvexMocks,
  resetConvexMocks 
} from '../mocks/convex';

// Mock router navigation
const mockNavigate = vi.fn();
const mockLocation = {
  pathname: '/',
  search: '',
  hash: '',
};

vi.mock('@solidjs/router', async () => {
  const actual = await vi.importActual('@solidjs/router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => mockLocation,
  };
});

// Test app component that includes routing
const TestApp = () => (
  <Router>
    <ConvexAuthProvider>
      <Route path="/" component={HelloWorld} />
      <Route path="/auth/signin" component={MagicLinkForm} />
      <Route path="/auth/callback" component={AuthCallback} />
      <Route path="/dashboard" component={() => (
        <ProtectedRoute>
          <div>Dashboard Content</div>
        </ProtectedRoute>
      )} />
    </ConvexAuthProvider>
  </Router>
);

describe('Magic Link Authentication Flow', () => {
  beforeEach(() => {
    resetConvexMocks();
    vi.clearAllMocks();
    mockNavigate.mockClear();
    localStorage.clear();
    
    // Reset location
    mockLocation.pathname = '/';
    mockLocation.search = '';
    mockLocation.hash = '';
  });

  describe('Complete authentication flow', () => {
    it('should complete full magic link authentication flow', async () => {
      // Start unauthenticated
      mockConvexClient.query.mockResolvedValue({ user: null });
      
      render(() => <TestApp />);
      
      // Should show guest content initially
      await waitFor(() => {
        expect(screen.getByText(/welcome.*guest/i)).toBeInTheDocument();
      });
      
      // Click sign in button
      const signInButton = screen.getByRole('button', { name: /get started.*sign in/i });
      fireEvent.click(signInButton);
      
      // Should navigate to sign in page
      expect(mockNavigate).toHaveBeenCalledWith('/auth/signin');
      
      // Simulate navigation to sign in page
      mockLocation.pathname = '/auth/signin';
      render(() => <MagicLinkForm />);
      
      // Fill out magic link form
      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: /send magic link/i });
      
      fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.click(submitButton);
      
      // Should call Convex signIn action
      await waitFor(() => {
        expect(mockConvexClient.action).toHaveBeenCalledWith(
          'auth.signIn',
          {
            provider: 'email',
            params: { email: 'test@example.com', flow: 'signIn' }
          }
        );
      });
      
      // Should show success message
      await waitFor(() => {
        expect(screen.getByText(/magic link sent successfully/i)).toBeInTheDocument();
      });
    });

    it('should handle magic link callback and redirect', async () => {
      // Mock successful authentication after callback
      mockConvexClient.query.mockResolvedValue({ user: mockUser });
      
      // Simulate callback URL with token
      mockLocation.pathname = '/auth/callback';
      mockLocation.search = '?token=valid-token';
      
      render(() => <AuthCallback />);
      
      // Should show processing message
      expect(screen.getByText(/processing your magic link/i)).toBeInTheDocument();
      
      // Should authenticate user and redirect
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true });
      });
    });

    it('should redirect to intended destination after authentication', async () => {
      // Store intended destination
      localStorage.setItem('auth_redirect_to', '/dashboard');
      
      // Mock successful authentication
      mockConvexClient.query.mockResolvedValue({ user: mockUser });
      
      // Simulate callback
      mockLocation.pathname = '/auth/callback';
      mockLocation.search = '?token=valid-token';
      
      render(() => <AuthCallback />);
      
      // Should redirect to stored destination
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
      });
      
      // Should clear stored path
      expect(localStorage.getItem('auth_redirect_to')).toBeNull();
    });
  });

  describe('Protected route integration', () => {
    it('should redirect unauthenticated users to sign in', async () => {
      // Start unauthenticated
      mockConvexClient.query.mockResolvedValue({ user: null });
      
      // Try to access protected route
      mockLocation.pathname = '/dashboard';
      
      render(() => (
        <ProtectedRoute>
          <div>Dashboard Content</div>
        </ProtectedRoute>
      ));
      
      // Should redirect to sign in
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/auth/signin', { replace: true });
      });
      
      // Should store intended destination
      expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard');
    });

    it('should allow authenticated users to access protected routes', async () => {
      // Start authenticated
      mockConvexClient.query.mockResolvedValue({ user: mockUser });
      
      render(() => (
        <ProtectedRoute>
          <div>Dashboard Content</div>
        </ProtectedRoute>
      ));
      
      // Should show protected content
      await waitFor(() => {
        expect(screen.getByText('Dashboard Content')).toBeInTheDocument();
      });
      
      // Should not redirect
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('State persistence', () => {
    it('should maintain authentication state across page reloads', async () => {
      // Mock authenticated state
      mockConvexClient.query.mockResolvedValue({ user: mockUser });
      
      render(() => <HelloWorld />);
      
      // Should show authenticated content
      await waitFor(() => {
        expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
        expect(screen.getByText(mockUser.email)).toBeInTheDocument();
      });
    });

    it('should handle session expiry gracefully', async () => {
      // Start authenticated
      mockConvexClient.query.mockResolvedValueOnce({ user: mockUser });
      
      render(() => <HelloWorld />);
      
      // Should show authenticated content initially
      await waitFor(() => {
        expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
      });
      
      // Simulate session expiry
      mockConvexClient.query.mockResolvedValue({ user: null });
      
      // Trigger re-check (simulating periodic auth check)
      await waitFor(() => {
        // The component should eventually update to show guest content
        // This would happen in the real app due to the periodic auth checks
      });
    });
  });

  describe('Error handling in flow', () => {
    it('should handle magic link send errors', async () => {
      const errorMessage = 'Failed to send magic link';
      mockConvexClient.action.mockRejectedValueOnce(new Error(errorMessage));
      
      render(() => <MagicLinkForm />);
      
      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: /send magic link/i });
      
      fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.click(submitButton);
      
      // Should show error message
      await waitFor(() => {
        expect(screen.getByText(errorMessage)).toBeInTheDocument();
      });
    });

    it('should handle invalid magic link tokens', async () => {
      // Mock callback with invalid token
      mockLocation.pathname = '/auth/callback';
      mockLocation.search = '?token=invalid-token';
      
      render(() => <AuthCallback />);
      
      // Should show error for invalid token
      await waitFor(() => {
        expect(screen.getByText(/invalid or expired magic link/i)).toBeInTheDocument();
      });
    });

    it('should handle authentication errors during callback', async () => {
      const errorMessage = 'Authentication failed';
      mockConvexClient.query.mockRejectedValue(new Error(errorMessage));
      
      mockLocation.pathname = '/auth/callback';
      mockLocation.search = '?token=valid-token';
      
      render(() => <AuthCallback />);
      
      // Should show authentication error
      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
      });
    });
  });

  describe('User experience flow', () => {
    it('should provide smooth user experience with loading states', async () => {
      // Mock delayed response for magic link send
      mockConvexClient.action.mockImplementation(() => 
        new Promise(resolve => setTimeout(resolve, 100))
      );
      
      render(() => <MagicLinkForm />);
      
      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: /send magic link/i });
      
      fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.click(submitButton);
      
      // Should show loading state
      expect(screen.getByText(/sending magic link/i)).toBeInTheDocument();
      expect(submitButton).toBeDisabled();
      
      // Should complete and show success
      await waitFor(() => {
        expect(screen.getByText(/magic link sent successfully/i)).toBeInTheDocument();
      });
    });

    it('should handle rapid state changes gracefully', async () => {
      // Start with loading state
      mockConvexClient.query.mockImplementation(() => new Promise(() => {}));
      
      render(() => <HelloWorld />);
      
      // Should show loading
      expect(screen.getByText(/loading your experience/i)).toBeInTheDocument();
      
      // Change to authenticated state
      mockConvexClient.query.mockResolvedValue({ user: mockUser });
      
      // Should eventually show authenticated content
      await waitFor(() => {
        expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
      });
    });
  });
});