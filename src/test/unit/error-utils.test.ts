import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getErrorType,
  getUserFriendlyMessage,
  isRetryableError,
  getRetryDelay,
  logError,
  createError,
} from '../../utils/errorUtils';

describe('Error Utils', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getErrorType', () => {
    it('should identify INVALID_EMAIL errors', () => {
      const errors = [
        'Invalid email format',
        'Email is invalid',
        'Invalid email address format',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('INVALID_EMAIL');
        expect(getErrorType(new Error(error))).toBe('INVALID_EMAIL');
      });
    });

    it('should identify MAGIC_LINK_EXPIRED errors', () => {
      const errors = [
        'Magic link has expired',
        'Link expired',
        'Token will expire soon',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('MAGIC_LINK_EXPIRED');
        expect(getErrorType(new Error(error))).toBe('MAGIC_LINK_EXPIRED');
      });
    });

    it('should identify NETWORK_ERROR errors', () => {
      const errors = [
        'Network error occurred',
        'Connection failed',
        'Fetch request failed',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('NETWORK_ERROR');
        expect(getErrorType(new Error(error))).toBe('NETWORK_ERROR');
      });
    });

    it('should identify SERVICE_UNAVAILABLE errors', () => {
      const errors = [
        'Service unavailable',
        'Service is unavailable',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('SERVICE_UNAVAILABLE');
        expect(getErrorType(new Error(error))).toBe('SERVICE_UNAVAILABLE');
      });
    });

    it('should identify UNAUTHORIZED errors', () => {
      const errors = [
        'Unauthorized access',
        'Access denied',
        'Forbidden resource',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('UNAUTHORIZED');
        expect(getErrorType(new Error(error))).toBe('UNAUTHORIZED');
      });
    });

    it('should identify VALIDATION_ERROR errors', () => {
      const errors = [
        'Validation failed',
        'Please validate your input',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('VALIDATION_ERROR');
        expect(getErrorType(new Error(error))).toBe('VALIDATION_ERROR');
      });
    });

    it('should identify AUTHENTICATION_ERROR errors', () => {
      const errors = [
        'Authentication failed',
        'Sign in error',
        'Login unsuccessful',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('AUTHENTICATION_ERROR');
        expect(getErrorType(new Error(error))).toBe('AUTHENTICATION_ERROR');
      });
    });

    it('should default to GENERIC_ERROR for unknown errors', () => {
      const errors = [
        'Something went wrong',
        'Unknown error',
        '',
      ];
      
      errors.forEach(error => {
        expect(getErrorType(error)).toBe('GENERIC_ERROR');
        expect(getErrorType(new Error(error))).toBe('GENERIC_ERROR');
      });
    });
  });

  describe('getUserFriendlyMessage', () => {
    it('should return user-friendly messages for each error type', () => {
      const testCases = [
        { type: 'INVALID_EMAIL', expected: 'Please enter a valid email address.' },
        { type: 'MAGIC_LINK_EXPIRED', expected: 'This magic link has expired. Please request a new one.' },
        { type: 'NETWORK_ERROR', expected: 'Unable to connect to the server. Please check your internet connection and try again.' },
        { type: 'SERVICE_UNAVAILABLE', expected: 'The service is temporarily unavailable. Please try again in a few moments.' },
        { type: 'UNAUTHORIZED', expected: 'You are not authorized to access this resource. Please sign in and try again.' },
        { type: 'AUTHENTICATION_ERROR', expected: 'Authentication failed. Please try signing in again.' },
      ];
      
      testCases.forEach(({ type, expected }) => {
        expect(getUserFriendlyMessage('Original error', type as any)).toBe(expected);
      });
    });

    it('should return original message for validation errors', () => {
      const originalMessage = 'Field is required';
      expect(getUserFriendlyMessage(originalMessage, 'VALIDATION_ERROR')).toBe(originalMessage);
    });

    it('should return original message for generic errors', () => {
      const originalMessage = 'Something went wrong';
      expect(getUserFriendlyMessage(originalMessage, 'GENERIC_ERROR')).toBe(originalMessage);
    });

    it('should auto-detect error type when not provided', () => {
      const error = 'Invalid email format';
      expect(getUserFriendlyMessage(error)).toBe('Please enter a valid email address.');
    });

    it('should handle Error objects', () => {
      const error = new Error('Invalid email format');
      expect(getUserFriendlyMessage(error)).toBe('Please enter a valid email address.');
    });

    it('should provide fallback message for empty errors', () => {
      expect(getUserFriendlyMessage('')).toBe('An unexpected error occurred. Please try again.');
    });
  });

  describe('isRetryableError', () => {
    it('should identify retryable errors', () => {
      const retryableErrors = [
        'Network error',
        'Service unavailable',
        'Something went wrong',
      ];
      
      retryableErrors.forEach(error => {
        expect(isRetryableError(error)).toBe(true);
        expect(isRetryableError(new Error(error))).toBe(true);
      });
    });

    it('should identify non-retryable errors', () => {
      const nonRetryableErrors = [
        'Invalid email format',
        'Magic link expired',
        'Unauthorized access',
        'Validation failed',
        'Authentication failed',
      ];
      
      nonRetryableErrors.forEach(error => {
        expect(isRetryableError(error)).toBe(false);
        expect(isRetryableError(new Error(error))).toBe(false);
      });
    });
  });

  describe('getRetryDelay', () => {
    it('should calculate exponential backoff delays', () => {
      expect(getRetryDelay(0)).toBe(1000);  // 1s
      expect(getRetryDelay(1)).toBe(2000);  // 2s
      expect(getRetryDelay(2)).toBe(4000);  // 4s
      expect(getRetryDelay(3)).toBe(8000);  // 8s
      expect(getRetryDelay(4)).toBe(16000); // 16s
    });

    it('should cap delay at 30 seconds', () => {
      expect(getRetryDelay(10)).toBe(30000);
      expect(getRetryDelay(100)).toBe(30000);
    });
  });

  describe('logError', () => {
    it('should log error with context', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      const error = new Error('Test error');
      const context = 'Test context';
      
      logError(error, context);
      
      expect(consoleSpy).toHaveBeenCalledWith(
        `[${context}]:`,
        expect.objectContaining({
          message: 'Test error',
          stack: error.stack,
          timestamp: expect.any(String),
          userAgent: expect.any(String),
          url: expect.any(String),
        })
      );
      
      consoleSpy.mockRestore();
    });

    it('should log string errors', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      const errorMessage = 'Test error message';
      
      logError(errorMessage);
      
      expect(consoleSpy).toHaveBeenCalledWith(
        '[Error]:',
        expect.objectContaining({
          message: errorMessage,
          stack: undefined,
        })
      );
      
      consoleSpy.mockRestore();
    });
  });

  describe('createError', () => {
    it('should create error with message and type', () => {
      const message = 'Test error';
      const type = 'NETWORK_ERROR';
      
      const error = createError(message, type);
      
      expect(error.message).toBe(message);
      expect(error.name).toBe(type);
    });

    it('should preserve original error stack and cause', () => {
      const originalError = new Error('Original error');
      const message = 'Wrapped error';
      
      const error = createError(message, 'GENERIC_ERROR', originalError);
      
      expect(error.message).toBe(message);
      expect(error.stack).toBe(originalError.stack);
      expect(error.cause).toBe(originalError);
    });

    it('should default to GENERIC_ERROR type', () => {
      const error = createError('Test error');
      
      expect(error.name).toBe('GENERIC_ERROR');
    });
  });
});