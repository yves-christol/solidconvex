import { ErrorType } from '../components/ErrorDisplay';

/**
 * Utility functions for error handling and classification
 */

/**
 * Determines the error type based on the error message or error object
 */
export function getErrorType(error: Error | string): ErrorType {
  const message = typeof error === 'string' ? error : error.message;
  const lowerMessage = message.toLowerCase();

  // Check for specific error patterns
  if (lowerMessage.includes('email') && (lowerMessage.includes('invalid') || lowerMessage.includes('format'))) {
    return 'INVALID_EMAIL';
  }

  if (lowerMessage.includes('expired') || lowerMessage.includes('expire')) {
    return 'MAGIC_LINK_EXPIRED';
  }

  if (lowerMessage.includes('network') || lowerMessage.includes('connection') || lowerMessage.includes('fetch')) {
    return 'NETWORK_ERROR';
  }

  if (lowerMessage.includes('service') && lowerMessage.includes('unavailable')) {
    return 'SERVICE_UNAVAILABLE';
  }

  if (lowerMessage.includes('unauthorized') || lowerMessage.includes('access denied') || lowerMessage.includes('forbidden')) {
    return 'UNAUTHORIZED';
  }

  if (lowerMessage.includes('validation') || lowerMessage.includes('validate')) {
    return 'VALIDATION_ERROR';
  }

  if (lowerMessage.includes('auth') || lowerMessage.includes('sign') || lowerMessage.includes('login')) {
    return 'AUTHENTICATION_ERROR';
  }

  return 'GENERIC_ERROR';
}

/**
 * Gets a user-friendly error message based on the error type
 */
export function getUserFriendlyMessage(error: Error | string, type?: ErrorType): string {
  const originalMessage = typeof error === 'string' ? error : error.message;
  const errorType = type || getErrorType(error);

  switch (errorType) {
    case 'INVALID_EMAIL':
      return 'Please enter a valid email address.';
    case 'MAGIC_LINK_EXPIRED':
      return 'This magic link has expired. Please request a new one.';
    case 'NETWORK_ERROR':
      return 'Unable to connect to the server. Please check your internet connection and try again.';
    case 'SERVICE_UNAVAILABLE':
      return 'The service is temporarily unavailable. Please try again in a few moments.';
    case 'UNAUTHORIZED':
      return 'You are not authorized to access this resource. Please sign in and try again.';
    case 'VALIDATION_ERROR':
      return originalMessage; // Validation errors are usually already user-friendly
    case 'AUTHENTICATION_ERROR':
      return 'Authentication failed. Please try signing in again.';
    default:
      return originalMessage || 'An unexpected error occurred. Please try again.';
  }
}

/**
 * Checks if an error is retryable
 */
export function isRetryableError(error: Error | string): boolean {
  const type = getErrorType(error);
  
  // These error types can typically be retried
  return [
    'NETWORK_ERROR',
    'SERVICE_UNAVAILABLE',
    'GENERIC_ERROR'
  ].includes(type);
}

/**
 * Gets retry delay in milliseconds based on attempt number
 */
export function getRetryDelay(attempt: number): number {
  // Exponential backoff: 1s, 2s, 4s, 8s, max 30s
  return Math.min(1000 * Math.pow(2, attempt), 30000);
}

/**
 * Logs error for debugging purposes
 */
export function logError(error: Error | string, context?: string): void {
  const errorMessage = typeof error === 'string' ? error : error.message;
  const errorStack = typeof error === 'string' ? undefined : error.stack;
  
  console.error(`[${context || 'Error'}]:`, {
    message: errorMessage,
    stack: errorStack,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href
  });
}

/**
 * Creates a standardized error object
 */
export function createError(message: string, type: ErrorType = 'GENERIC_ERROR', originalError?: Error): Error {
  const error = new Error(message);
  error.name = type;
  
  if (originalError) {
    error.stack = originalError.stack;
    error.cause = originalError;
  }
  
  return error;
}