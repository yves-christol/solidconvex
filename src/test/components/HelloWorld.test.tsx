import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@solidjs/testing-library';
import HelloWorld from '../../components/HelloWorld';
import { 
  renderWithAuth, 
  mockAuthenticatedState, 
  mockUnauthenticatedState, 
  mockLoadingState,
  mockErrorState,
  mockUser 
} from '../utils/auth-test-utils';

describe('HelloWorld', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('loading state', () => {
    beforeEach(() => {
      mockLoadingState();
    });

    it('should show loading spinner', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      expect(screen.getByText(/loading your experience/i)).toBeInTheDocument();
      expect(screen.getByText(/checking your authentication status/i)).toBeInTheDocument();
    });

    it('should not show authenticated or unauthenticated content while loading', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      expect(screen.queryByText(/welcome back/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/guest/i)).not.toBeInTheDocument();
    });
  });

  describe('authenticated state', () => {
    beforeEach(() => {
      mockAuthenticatedState();
    });

    it('should show personalized welcome message', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Hello, World! 👋')).toBeInTheDocument();
        expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
      });
    });

    it('should display user information', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(mockUser.email)).toBeInTheDocument();
        expect(screen.getByText(/authenticated/i)).toBeInTheDocument();
      });
    });

    it('should show user name when available', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        // Should show the email prefix as name since mockUser doesn't have a name
        expect(screen.getByText(/test/i)).toBeInTheDocument();
      });
    });

    it('should show navigation options for authenticated users', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /profile/i })).toBeInTheDocument();
      });
    });

    it('should show sign out button', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument();
      });
    });

    it('should display account information card', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Your Account')).toBeInTheDocument();
        expect(screen.getByText('Email')).toBeInTheDocument();
        expect(screen.getByText('Status')).toBeInTheDocument();
      });
    });

    it('should show success checkmark icon', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        // Check for the success icon container
        const iconContainer = screen.getByText('Hello, World! 👋').parentElement?.querySelector('[class*="green"]');
        expect(iconContainer).toBeInTheDocument();
      });
    });

    it('should display feature unlock message', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(/you're successfully authenticated/i)).toBeInTheDocument();
        expect(screen.getByText(/explore what you can do/i)).toBeInTheDocument();
      });
    });
  });

  describe('unauthenticated state', () => {
    beforeEach(() => {
      mockUnauthenticatedState();
    });

    it('should show guest welcome message', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Hello, World! 🌍')).toBeInTheDocument();
        expect(screen.getByText(/welcome.*guest/i)).toBeInTheDocument();
      });
    });

    it('should show guest access information', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Guest Access')).toBeInTheDocument();
        expect(screen.getByText('Guest Mode')).toBeInTheDocument();
        expect(screen.getByText('Public Content')).toBeInTheDocument();
      });
    });

    it('should show sign in button', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /get started.*sign in/i })).toBeInTheDocument();
      });
    });

    it('should display features preview', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(/what you'll unlock after signing in/i)).toBeInTheDocument();
        expect(screen.getByText('Personalized Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Profile Management')).toBeInTheDocument();
        expect(screen.getByText('Secure Authentication')).toBeInTheDocument();
      });
    });

    it('should show call to action', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(/ready to unlock the full experience/i)).toBeInTheDocument();
        expect(screen.getByText(/sign in with your email/i)).toBeInTheDocument();
      });
    });

    it('should show guest icon', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        // Check for the guest icon container
        const iconContainer = screen.getByText('Hello, World! 🌍').parentElement?.querySelector('[class*="purple"]');
        expect(iconContainer).toBeInTheDocument();
      });
    });

    it('should not show authenticated-only content', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.queryByText('Your Account')).not.toBeInTheDocument();
        expect(screen.queryByText(/sign out/i)).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /dashboard/i })).not.toBeInTheDocument();
      });
    });
  });

  describe('error state', () => {
    beforeEach(() => {
      mockErrorState('Authentication failed');
    });

    it('should show error message', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Authentication failed')).toBeInTheDocument();
      });
    });

    it('should show error display component', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Authentication Error')).toBeInTheDocument();
        expect(screen.getByText(/please try refreshing/i)).toBeInTheDocument();
      });
    });

    it('should provide retry option', async () => {
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /refresh page/i })).toBeInTheDocument();
      });
    });
  });

  describe('reactive state changes', () => {
    it('should update content when authentication state changes', async () => {
      // Start with unauthenticated state
      mockUnauthenticatedState();
      const { rerender } = renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(/guest/i)).toBeInTheDocument();
      });
      
      // Change to authenticated state
      mockAuthenticatedState();
      rerender(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
        expect(screen.queryByText(/guest/i)).not.toBeInTheDocument();
      });
    });

    it('should show loading state during transitions', async () => {
      // Start with loading state
      mockLoadingState();
      renderWithAuth(() => <HelloWorld />);
      
      expect(screen.getByText(/loading your experience/i)).toBeInTheDocument();
      expect(screen.queryByText(/hello, world/i)).not.toBeInTheDocument();
    });
  });

  describe('footer', () => {
    it('should show branding footer', async () => {
      mockUnauthenticatedState();
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByText('Convex + SolidJS Boilerplate')).toBeInTheDocument();
      });
    });

    it('should show animated dots', async () => {
      mockUnauthenticatedState();
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        const footer = screen.getByText('Convex + SolidJS Boilerplate').parentElement;
        expect(footer?.querySelector('[class*="animate-pulse"]')).toBeInTheDocument();
      });
    });
  });

  describe('accessibility', () => {
    it('should have proper heading structure', async () => {
      mockUnauthenticatedState();
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
      });
    });

    it('should have accessible navigation links', async () => {
      mockAuthenticatedState();
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
        const profileLink = screen.getByRole('link', { name: /profile/i });
        
        expect(dashboardLink).toHaveAttribute('href', '/dashboard');
        expect(profileLink).toHaveAttribute('href', '/profile');
      });
    });

    it('should have proper button roles', async () => {
      mockUnauthenticatedState();
      renderWithAuth(() => <HelloWorld />);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /get started.*sign in/i })).toBeInTheDocument();
      });
    });
  });
});