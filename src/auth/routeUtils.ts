/**
 * Utility functions for handling protected routes and authentication redirects
 */

/**
 * Gets the stored redirect path from localStorage
 * @returns The stored path or null if none exists
 */
export function getStoredRedirectPath(): string | null {
  try {
    return localStorage.getItem('auth_redirect_to');
  } catch {
    // Handle cases where localStorage is not available
    return null;
  }
}

/**
 * Stores the current path for post-authentication redirect
 * @param path The path to store
 */
export function storeRedirectPath(path: string): void {
  try {
    // Don't store auth-related paths to avoid redirect loops
    if (!path.includes('/auth/')) {
      localStorage.setItem('auth_redirect_to', path);
    }
  } catch {
    // Handle cases where localStorage is not available
    console.warn('Unable to store redirect path - localStorage not available');
  }
}

/**
 * Clears the stored redirect path
 */
export function clearStoredRedirectPath(): void {
  try {
    localStorage.removeItem('auth_redirect_to');
  } catch {
    // Handle cases where localStorage is not available
    console.warn('Unable to clear redirect path - localStorage not available');
  }
}

/**
 * Gets the redirect path after successful authentication
 * Falls back to a default path if no stored path exists
 * @param defaultPath The default path to use if no stored path exists
 * @returns The path to redirect to
 */
export function getPostAuthRedirectPath(defaultPath: string = '/'): string {
  const storedPath = getStoredRedirectPath();
  
  // Clear the stored path since we're using it
  if (storedPath) {
    clearStoredRedirectPath();
  }
  
  // Return stored path or default
  return storedPath || defaultPath;
}

/**
 * Checks if a path should be considered protected
 * @param path The path to check
 * @param protectedPaths Array of protected path patterns
 * @returns True if the path should be protected
 */
export function isProtectedPath(
  path: string, 
  protectedPaths: string[] = ['/dashboard', '/profile']
): boolean {
  return protectedPaths.some(protectedPath => 
    path.startsWith(protectedPath)
  );
}

/**
 * Validates that a redirect path is safe to use
 * @param path The path to validate
 * @returns True if the path is safe for redirect
 */
export function isSafeRedirectPath(path: string): boolean {
  try {
    // Check for absolute URLs (protocol-based)
    if (path.includes('://') || path.startsWith('//')) {
      return false;
    }
    
    // Check for javascript: protocol
    if (path.toLowerCase().startsWith('javascript:')) {
      return false;
    }
    
    // Check if it's a relative path (starts with /)
    if (!path.startsWith('/')) {
      return false;
    }
    
    // Avoid redirecting to auth pages to prevent loops
    if (path.includes('/auth/')) {
      return false;
    }
    
    // Basic validation - could be enhanced with more security checks
    return true;
  } catch {
    return false;
  }
}