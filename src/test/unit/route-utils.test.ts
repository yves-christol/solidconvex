import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getStoredRedirectPath,
  storeRedirectPath,
  clearStoredRedirectPath,
  getPostAuthRedirectPath,
  isProtectedPath,
  isSafeRedirectPath,
} from '../../auth/routeUtils';

describe('Route Utils', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('getStoredRedirectPath', () => {
    it('should return stored path from localStorage', () => {
      const testPath = '/dashboard';
      localStorage.setItem('auth_redirect_to', testPath);
      
      expect(getStoredRedirectPath()).toBe(testPath);
    });

    it('should return null when no path is stored', () => {
      expect(getStoredRedirectPath()).toBeNull();
    });

    it('should handle localStorage errors gracefully', () => {
      // Mock localStorage to throw an error
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = vi.fn().mockImplementation(() => {
        throw new Error('localStorage error');
      });

      expect(getStoredRedirectPath()).toBeNull();

      // Restore original method
      localStorage.getItem = originalGetItem;
    });
  });

  describe('storeRedirectPath', () => {
    it('should store valid path in localStorage', () => {
      const testPath = '/dashboard';
      storeRedirectPath(testPath);
      
      expect(localStorage.getItem('auth_redirect_to')).toBe(testPath);
    });

    it('should not store auth-related paths', () => {
      const authPaths = ['/auth/signin', '/auth/callback', '/auth/signup'];
      
      authPaths.forEach(path => {
        storeRedirectPath(path);
        expect(localStorage.getItem('auth_redirect_to')).toBeNull();
      });
    });

    it('should handle localStorage errors gracefully', () => {
      // Mock localStorage to throw an error
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn().mockImplementation(() => {
        throw new Error('localStorage error');
      });

      expect(() => storeRedirectPath('/dashboard')).not.toThrow();
      expect(consoleSpy).toHaveBeenCalledWith('Unable to store redirect path - localStorage not available');

      // Restore original method
      localStorage.setItem = originalSetItem;
      consoleSpy.mockRestore();
    });
  });

  describe('clearStoredRedirectPath', () => {
    it('should remove stored path from localStorage', () => {
      localStorage.setItem('auth_redirect_to', '/dashboard');
      clearStoredRedirectPath();
      
      expect(localStorage.getItem('auth_redirect_to')).toBeNull();
    });

    it('should handle localStorage errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const originalRemoveItem = localStorage.removeItem;
      localStorage.removeItem = vi.fn().mockImplementation(() => {
        throw new Error('localStorage error');
      });

      expect(() => clearStoredRedirectPath()).not.toThrow();
      expect(consoleSpy).toHaveBeenCalledWith('Unable to clear redirect path - localStorage not available');

      // Restore original method
      localStorage.removeItem = originalRemoveItem;
      consoleSpy.mockRestore();
    });
  });

  describe('getPostAuthRedirectPath', () => {
    it('should return stored path and clear it', () => {
      const testPath = '/dashboard';
      localStorage.setItem('auth_redirect_to', testPath);
      
      const result = getPostAuthRedirectPath();
      
      expect(result).toBe(testPath);
      expect(localStorage.getItem('auth_redirect_to')).toBeNull();
    });

    it('should return default path when no stored path', () => {
      const defaultPath = '/home';
      const result = getPostAuthRedirectPath(defaultPath);
      
      expect(result).toBe(defaultPath);
    });

    it('should return "/" when no stored path and no default provided', () => {
      const result = getPostAuthRedirectPath();
      
      expect(result).toBe('/');
    });
  });

  describe('isProtectedPath', () => {
    it('should identify protected paths correctly', () => {
      const protectedPaths = ['/dashboard', '/profile'];
      
      expect(isProtectedPath('/dashboard', protectedPaths)).toBe(true);
      expect(isProtectedPath('/dashboard/settings', protectedPaths)).toBe(true);
      expect(isProtectedPath('/profile', protectedPaths)).toBe(true);
      expect(isProtectedPath('/profile/edit', protectedPaths)).toBe(true);
    });

    it('should identify non-protected paths correctly', () => {
      const protectedPaths = ['/dashboard', '/profile'];
      
      expect(isProtectedPath('/', protectedPaths)).toBe(false);
      expect(isProtectedPath('/auth/signin', protectedPaths)).toBe(false);
      expect(isProtectedPath('/public', protectedPaths)).toBe(false);
    });

    it('should use default protected paths when none provided', () => {
      expect(isProtectedPath('/dashboard')).toBe(true);
      expect(isProtectedPath('/profile')).toBe(true);
      expect(isProtectedPath('/')).toBe(false);
    });
  });

  describe('isSafeRedirectPath', () => {
    it('should allow safe relative paths', () => {
      const safePaths = ['/', '/dashboard', '/profile', '/settings'];
      
      safePaths.forEach(path => {
        expect(isSafeRedirectPath(path)).toBe(true);
      });
    });

    it('should reject absolute URLs', () => {
      const unsafePaths = [
        'http://example.com',
        'https://malicious.com',
        '//evil.com',
        'javascript:alert(1)',
      ];
      
      unsafePaths.forEach(path => {
        expect(isSafeRedirectPath(path)).toBe(false);
      });
    });

    it('should reject auth-related paths', () => {
      const authPaths = ['/auth/signin', '/auth/callback', '/auth/signup'];
      
      authPaths.forEach(path => {
        expect(isSafeRedirectPath(path)).toBe(false);
      });
    });

    it('should handle invalid input gracefully', () => {
      expect(isSafeRedirectPath('')).toBe(false);
    });
  });
});