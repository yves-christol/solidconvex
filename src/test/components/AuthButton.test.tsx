import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@solidjs/testing-library';
import AuthButton from '../../components/AuthButton';
import { 
  renderWithAuth, 
  mockAuthenticatedState, 
  mockUnauthenticatedState, 
  mockConvexClient 
} from '../utils/auth-test-utils';

// Mock router
const mockNavigate = vi.fn();
vi.mock('@solidjs/router', async () => {
  const actual = await vi.importActual('@solidjs/router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('AuthButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigate.mockClear();
  });

  describe('when unauthenticated', () => {
    beforeEach(() => {
      mockUnauthenticatedState();
    });

    it('should show sign in button', async () => {
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
      });
    });

    it('should navigate to sign in page when clicked', async () => {
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signInButton = screen.getByRole('button', { name: /sign in/i });
        fireEvent.click(signInButton);
      });
      
      expect(mockNavigate).toHaveBeenCalledWith('/auth/signin');
    });

    it('should call custom onSignInClick when provided', async () => {
      const onSignInClick = vi.fn();
      renderWithAuth(() => <AuthButton onSignInClick={onSignInClick} />);
      
      await waitFor(() => {
        const signInButton = screen.getByRole('button', { name: /sign in/i });
        fireEvent.click(signInButton);
      });
      
      expect(onSignInClick).toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should use custom sign in text', async () => {
      const customText = 'Custom Sign In';
      renderWithAuth(() => <AuthButton signInText={customText} />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: customText })).toBeInTheDocument();
      });
    });

    it('should store current path for redirect', async () => {
      // Mock window.location
      Object.defineProperty(window, 'location', {
        value: {
          pathname: '/dashboard',
          search: '?tab=settings',
        },
        writable: true,
      });
      
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signInButton = screen.getByRole('button', { name: /sign in/i });
        fireEvent.click(signInButton);
      });
      
      expect(localStorage.getItem('auth_redirect_to')).toBe('/dashboard?tab=settings');
    });

    it('should not store auth paths for redirect', async () => {
      Object.defineProperty(window, 'location', {
        value: {
          pathname: '/auth/signin',
          search: '',
        },
        writable: true,
      });
      
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signInButton = screen.getByRole('button', { name: /sign in/i });
        fireEvent.click(signInButton);
      });
      
      expect(localStorage.getItem('auth_redirect_to')).toBeNull();
    });
  });

  describe('when authenticated', () => {
    beforeEach(() => {
      mockAuthenticatedState();
    });

    it('should show sign out button', async () => {
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument();
      });
    });

    it('should sign out when clicked', async () => {
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signOutButton = screen.getByRole('button', { name: /sign out/i });
        fireEvent.click(signOutButton);
      });
      
      expect(mockConvexClient.action).toHaveBeenCalledWith('auth.signOut', {});
    });

    it('should navigate to home after sign out', async () => {
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signOutButton = screen.getByRole('button', { name: /sign out/i });
        fireEvent.click(signOutButton);
      });
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true });
      });
    });

    it('should call onSignOutSuccess callback', async () => {
      const onSignOutSuccess = vi.fn();
      renderWithAuth(() => <AuthButton onSignOutSuccess={onSignOutSuccess} />);
      
      await waitFor(() => {
        const signOutButton = screen.getByRole('button', { name: /sign out/i });
        fireEvent.click(signOutButton);
      });
      
      await waitFor(() => {
        expect(onSignOutSuccess).toHaveBeenCalled();
      });
    });

    it('should handle sign out errors', async () => {
      const errorMessage = 'Sign out failed';
      const onSignOutError = vi.fn();
      mockConvexClient.action.mockRejectedValueOnce(new Error(errorMessage));
      
      renderWithAuth(() => <AuthButton onSignOutError={onSignOutError} />);
      
      await waitFor(() => {
        const signOutButton = screen.getByRole('button', { name: /sign out/i });
        fireEvent.click(signOutButton);
      });
      
      await waitFor(() => {
        expect(onSignOutError).toHaveBeenCalledWith(errorMessage);
      });
    });

    it('should use custom sign out text', async () => {
      const customText = 'Custom Sign Out';
      renderWithAuth(() => <AuthButton signOutText={customText} />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: customText })).toBeInTheDocument();
      });
    });

    it('should show user info when enabled', async () => {
      renderWithAuth(() => <AuthButton showUserInfo={true} />);
      
      await waitFor(() => {
        expect(screen.getByText('T')).toBeInTheDocument(); // First letter of email
        expect(screen.getByText('test@example.com')).toBeInTheDocument();
      });
    });

    it('should show loading state during sign out', async () => {
      mockConvexClient.action.mockImplementation(() => 
        new Promise(resolve => setTimeout(resolve, 100))
      );
      
      renderWithAuth(() => <AuthButton />);
      
      await waitFor(() => {
        const signOutButton = screen.getByRole('button', { name: /sign out/i });
        fireEvent.click(signOutButton);
      });
      
      expect(screen.getByText(/signing out/i)).toBeInTheDocument();
      expect(screen.getByRole('button')).toBeDisabled();
      
      await waitFor(() => {
        expect(screen.queryByText(/signing out/i)).not.toBeInTheDocument();
      });
    });
  });

  it('should apply custom className', async () => {
    const customClass = 'custom-auth-button';
    mockUnauthenticatedState();
    
    renderWithAuth(() => <AuthButton className={customClass} />);
    
    await waitFor(() => {
      const container = screen.getByRole('button').parentElement;
      expect(container).toHaveClass(customClass);
    });
  });

  it('should be disabled during auth loading', async () => {
    // Mock loading state by not resolving the auth check
    mockConvexClient.query.mockImplementation(() => new Promise(() => {}));
    
    renderWithAuth(() => <AuthButton />);
    
    // Should show loading state
    await waitFor(() => {
      expect(screen.getByText(/loading/i)).toBeInTheDocument();
      expect(screen.getByRole('button')).toBeDisabled();
    });
  });
});