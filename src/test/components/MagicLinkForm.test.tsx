import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@solidjs/testing-library';
import MagicLinkForm from '../../components/MagicLinkForm';
import { renderWithAuth, mockUnauthenticatedState, mockConvexClient } from '../utils/auth-test-utils';

describe('MagicLinkForm', () => {
  beforeEach(() => {
    mockUnauthenticatedState();
    vi.clearAllMocks();
  });

  it('should render form elements correctly', () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send magic link/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
  });

  it('should validate email format', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Test invalid email
    fireEvent.input(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    });
    
    expect(mockConvexClient.action).not.toHaveBeenCalled();
  });

  it('should require email field', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Submit without email
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
    
    expect(mockConvexClient.action).not.toHaveBeenCalled();
  });

  it('should submit valid email', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockConvexClient.action).toHaveBeenCalledWith(
        'auth.signIn',
        {
          provider: 'email',
          params: { email: 'test@example.com', flow: 'signIn' }
        }
      );
    });
  });

  it('should show success message after successful submission', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/magic link sent successfully/i)).toBeInTheDocument();
      expect(screen.getByText(/check your email for a secure magic link/i)).toBeInTheDocument();
    });
  });

  it('should clear form after successful submission', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(emailInput.value).toBe('');
    });
  });

  it('should call onSuccess callback when provided', async () => {
    const onSuccess = vi.fn();
    renderWithAuth(() => <MagicLinkForm onSuccess={onSuccess} />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled();
    });
  });

  it('should show loading state during submission', async () => {
    // Mock a delayed response
    mockConvexClient.action.mockImplementation(() => 
      new Promise(resolve => setTimeout(resolve, 100))
    );
    
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    // Check loading state
    expect(screen.getByText(/sending magic link/i)).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
    
    await waitFor(() => {
      expect(screen.queryByText(/sending magic link/i)).not.toBeInTheDocument();
    });
  });

  it('should handle submission errors', async () => {
    const errorMessage = 'Failed to send magic link';
    mockConvexClient.action.mockRejectedValueOnce(new Error(errorMessage));
    
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should disable form during loading', async () => {
    // Mock a delayed response
    mockConvexClient.action.mockImplementation(() => 
      new Promise(resolve => setTimeout(resolve, 100))
    );
    
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Enter valid email and submit
    fireEvent.input(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(submitButton);
    
    // Check that form is disabled
    expect(emailInput).toBeDisabled();
    expect(submitButton).toBeDisabled();
    
    await waitFor(() => {
      expect(emailInput).not.toBeDisabled();
      expect(submitButton).not.toBeDisabled();
    });
  });

  it('should apply custom className', () => {
    const customClass = 'custom-form-class';
    renderWithAuth(() => <MagicLinkForm className={customClass} />);
    
    const formContainer = screen.getByText('Welcome back').closest('div');
    expect(formContainer?.parentElement).toHaveClass(customClass);
  });

  it('should clear validation errors when typing', async () => {
    renderWithAuth(() => <MagicLinkForm />);
    
    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: /send magic link/i });
    
    // Trigger validation error
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
    
    // Start typing to clear error
    fireEvent.input(emailInput, { target: { value: 'test@' } });
    
    await waitFor(() => {
      expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
    });
  });
});