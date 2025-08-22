import { describe, it, expect } from 'vitest';
import { getErrorType } from '../../utils/errorUtils';

describe('Error Debug', () => {
  it('should debug email error detection', () => {
    const testError = 'Invalid email format';
    console.log('Testing error:', testError);
    console.log('Lowercase:', testError.toLowerCase());
    console.log('Includes email:', testError.toLowerCase().includes('email'));
    console.log('Includes invalid:', testError.toLowerCase().includes('invalid'));
    
    const result = getErrorType(testError);
    console.log('Result:', result);
    
    expect(result).toBe('INVALID_EMAIL');
  });
});