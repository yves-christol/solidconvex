# Protected Route System

## Overview

The protected route system ensures that sensitive content is only accessible to authenticated users. It provides seamless redirect functionality that maintains the user's intended destination.

## Components

### ProtectedRoute

A wrapper component that protects its children from unauthenticated access.

```tsx
import { ProtectedRoute } from './components';

// Basic usage
<ProtectedRoute>
  <DashboardComponent />
</ProtectedRoute>

// With custom redirect
<ProtectedRoute redirectTo="/custom-signin">
  <AdminPanel />
</ProtectedRoute>

// With custom loading fallback
<ProtectedRoute fallback={<CustomLoader />}>
  <UserProfile />
</ProtectedRoute>
```

### Props

- `children`: The content to protect
- `fallback?`: Custom loading component (optional)
- `redirectTo?`: Custom redirect path (defaults to `/auth/signin`)

## Route Utilities

### Available Functions

- `storeRedirectPath(path)`: Store intended destination
- `getPostAuthRedirectPath(defaultPath)`: Get redirect path after auth
- `clearStoredRedirectPath()`: Clear stored path
- `isProtectedPath(path, protectedPaths)`: Check if path needs protection
- `isSafeRedirectPath(path)`: Validate redirect path safety

## Features

### Automatic Redirect Preservation

When an unauthenticated user tries to access a protected route:

1. The current path is stored in localStorage
2. User is redirected to sign-in page
3. After successful authentication, user is redirected back to original destination

### Loading States

- Shows loading spinner while checking authentication
- Supports custom loading components
- Accessible loading indicators with ARIA labels

### Error Handling

- Handles authentication errors gracefully
- Redirects on session expiry
- Prevents redirect loops with auth pages

### Security Features

- Validates redirect paths to prevent open redirects
- Avoids storing auth-related paths
- Handles localStorage unavailability gracefully

## Usage Examples

### Basic Protected Route

```tsx
<Route path="/dashboard" component={() => (
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
)} />
```

### Multiple Protected Routes

```tsx
<Route path="/dashboard" component={() => (
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
)} />
<Route path="/profile" component={() => (
  <ProtectedRoute>
    <UserProfile />
  </ProtectedRoute>
)} />
```

### Custom Redirect Path

```tsx
<ProtectedRoute redirectTo="/admin/signin">
  <AdminPanel />
</ProtectedRoute>
```

## Integration with Authentication

The protected route system integrates seamlessly with the Convex authentication context:

- Uses `useAuth()` hook for authentication state
- Responds to authentication changes reactively
- Handles loading and error states from auth context

## Testing

To test the protected route system:

1. Navigate to `/dashboard` or `/profile` while unauthenticated
2. Verify redirect to sign-in page
3. Complete authentication flow
4. Verify redirect back to intended destination
5. Test navigation between protected routes while authenticated