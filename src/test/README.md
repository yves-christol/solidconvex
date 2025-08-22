# Test Suite Documentation

This directory contains a comprehensive test suite for the Convex + SolidJS boilerplate application.

## Test Structure

### Unit Tests (`src/test/unit/`)
- **auth-hooks.test.tsx**: Tests for authentication hooks (useAuth, useUser, useIsAuthenticated, useAuthError)
- **route-utils.test.ts**: Tests for route utility functions (redirect path management, protected routes)
- **error-utils.test.ts**: Tests for error handling utilities (error classification, user-friendly messages)

### Component Tests (`src/test/components/`)
- **MagicLinkForm.test.tsx**: Tests for the magic link authentication form
- **AuthButton.test.tsx**: Tests for the authentication button component
- **ProtectedRoute.test.tsx**: Tests for protected route functionality
- **HelloWorld.test.tsx**: Tests for the hello world demonstration page

### Integration Tests (`src/test/integration/`)
- **magic-link-flow.test.tsx**: End-to-end tests for the complete magic link authentication flow

### Test Utilities (`src/test/utils/`)
- **auth-test-utils.tsx**: Utilities for testing authentication components
- **mocks/convex.ts**: Mock implementations for Convex client and API

## Test Coverage

The test suite covers:

### Authentication System
- ✅ Authentication hooks and context
- ✅ Magic link form validation and submission
- ✅ Sign in/out button functionality
- ✅ Protected route access control
- ✅ Authentication state management
- ✅ Error handling for auth operations

### Route Management
- ✅ Redirect path storage and retrieval
- ✅ Protected path identification
- ✅ Safe redirect validation
- ✅ Post-authentication redirects

### Error Handling
- ✅ Error type classification
- ✅ User-friendly error messages
- ✅ Retry logic for recoverable errors
- ✅ Error logging and debugging

### User Interface
- ✅ Component rendering with different auth states
- ✅ Loading states and transitions
- ✅ Form validation and user feedback
- ✅ Accessibility features

### Integration Flows
- ✅ Complete magic link authentication flow
- ✅ Protected route access patterns
- ✅ State persistence across sessions
- ✅ Error recovery scenarios

## Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests once
npm run test:run

# Run specific test file
npm run test:run src/test/unit/auth-hooks.test.tsx

# Run tests with coverage
npm run test:coverage
```

## Test Configuration

- **Framework**: Vitest
- **Testing Library**: @solidjs/testing-library
- **Environment**: jsdom
- **Setup**: `src/test/setup.ts`
- **Config**: `vitest.config.ts`

## Mocking Strategy

The test suite uses comprehensive mocking for:
- Convex client and API calls
- Browser APIs (localStorage, location)
- Router navigation
- Authentication state

## Best Practices

1. **Isolation**: Each test is isolated with proper setup/teardown
2. **Realistic**: Tests use realistic data and scenarios
3. **Comprehensive**: Tests cover happy paths, error cases, and edge cases
4. **Maintainable**: Tests are well-organized and documented
5. **Fast**: Tests run quickly with efficient mocking

## Requirements Coverage

This test suite fulfills the requirements from task 10:

- ✅ Unit tests for authentication hooks and utilities
- ✅ Component tests for auth forms and protected routes  
- ✅ Integration tests for magic link flow
- ✅ Tests for hello world page state changes
- ✅ Comprehensive error handling coverage
- ✅ Loading state and transition testing
- ✅ Accessibility and user experience validation