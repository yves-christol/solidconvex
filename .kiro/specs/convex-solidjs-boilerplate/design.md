# Design Document

## Overview

This design outlines a modern web application boilerplate that integrates Convex as the backend-as-a-service with SolidJS as the frontend framework. The application will feature magic link authentication, routing with SolidRouter, styling with TailwindCSS, and a demonstration page showcasing authentication states.

The key challenge is creating SolidJS-compatible authentication components that work with Convex's authentication system, since Convex only provides React components out of the box. We'll build custom SolidJS components that interface with Convex's authentication APIs directly.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[SolidJS Frontend] --> B[Convex Client]
    B --> C[Convex Backend]
    C --> D[Authentication Service]
    C --> E[Database]
    D --> F[Email Service]
    
    subgraph "Frontend Components"
        G[Auth Provider]
        H[Auth Components]
        I[Protected Routes]
        J[Hello World Page]
    end
    
    A --> G
    G --> H
    G --> I
    G --> J
```

### Technology Stack

- **Frontend Framework**: SolidJS with TypeScript
- **Backend**: Convex (Backend-as-a-Service)
- **Routing**: SolidRouter
- **Styling**: TailwindCSS v4
- **Authentication**: Convex Auth with Magic Links
- **Build Tool**: Vite
- **Package Manager**: pnpm

## Components and Interfaces

### Authentication System

#### ConvexAuthProvider
A SolidJS context provider that wraps the Convex client and manages authentication state.

```typescript
interface AuthContextValue {
  user: () => User | null;
  isLoading: () => boolean;
  isAuthenticated: () => boolean;
  signOut: () => Promise<void>;
  sendMagicLink: (email: string) => Promise<void>;
}
```

#### Authentication Components

1. **MagicLinkForm**: Email input form for requesting magic links
2. **AuthButton**: Sign in/out button that adapts based on auth state
3. **UserProfile**: Display user information when authenticated

#### Authentication Hooks

```typescript
// Custom hooks for authentication
const useAuth = () => AuthContextValue;
const useUser = () => User | null;
const useIsAuthenticated = () => boolean;
```

### Routing Structure

```
/                    - Hello World page (public)
/auth/signin         - Magic link request page
/auth/callback       - Magic link callback handler
/dashboard           - Protected dashboard (example)
```

### Protected Route Component

```typescript
interface ProtectedRouteProps {
  children: JSXElement;
  fallback?: JSXElement;
}
```

## Data Models

### User Model (from Convex)
```typescript
interface User {
  _id: string;
  email: string;
  name?: string;
  _creationTime: number;
}
```

### Authentication State
```typescript
interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}
```

## Error Handling

### Authentication Errors
- Invalid email format validation
- Magic link expiration handling
- Network connectivity issues
- Convex service errors

### Error Display Strategy
- Toast notifications for temporary errors
- Inline form validation messages
- Fallback UI for loading states
- Graceful degradation for offline scenarios

### Error Types
```typescript
type AuthError = 
  | 'INVALID_EMAIL'
  | 'MAGIC_LINK_EXPIRED' 
  | 'NETWORK_ERROR'
  | 'SERVICE_UNAVAILABLE'
  | 'UNAUTHORIZED';
```

## Testing Strategy

### Unit Testing
- Authentication hook logic
- Form validation functions
- Route protection logic
- Component rendering with different auth states

### Integration Testing
- Magic link flow end-to-end
- Route navigation with authentication
- Convex client integration
- Authentication state persistence

### Component Testing
- Auth form interactions
- Protected route behavior
- User profile display
- Hello world page state changes

### Testing Tools
- Vitest for unit tests
- SolidJS Testing Library for component tests
- Mock Convex client for isolated testing

## Implementation Details

### Convex Integration

#### Authentication Setup
Convex will be configured with email-based authentication using magic links. The authentication flow will:

1. User enters email in MagicLinkForm
2. Convex sends magic link email
3. User clicks link, redirected to callback route
4. Callback route processes token and authenticates user
5. User redirected to intended destination

#### Convex Schema
```typescript
// convex/schema.ts
export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.optional(v.string()),
  }).index("by_email", ["email"]),
});
```

### SolidJS Authentication Components

#### Context Implementation
The authentication context will use SolidJS's `createContext` and reactive primitives to manage state:

```typescript
const [authState, setAuthState] = createStore<AuthState>({
  user: null,
  isLoading: true,
  error: null
});
```

#### Reactive Authentication State
Using SolidJS signals and effects to automatically update UI when authentication state changes:

```typescript
const isAuthenticated = createMemo(() => !!authState.user);
const userEmail = createMemo(() => authState.user?.email);
```

### Route Protection

Protected routes will use a higher-order component that checks authentication status and redirects unauthenticated users:

```typescript
const ProtectedRoute = (props: ProtectedRouteProps) => {
  const auth = useAuth();
  
  return (
    <Show 
      when={auth.isAuthenticated()} 
      fallback={<Navigate href="/auth/signin" />}
    >
      {props.children}
    </Show>
  );
};
```

### Hello World Demonstration Page

The hello world page will demonstrate authentication states:

- **Unauthenticated**: Welcome message with sign-in prompt
- **Authenticated**: Personalized greeting with user email
- **Loading**: Loading spinner during auth check

### Styling Approach

Using TailwindCSS utility classes for:
- Responsive design patterns
- Component styling consistency
- Dark/light mode support (optional)
- Accessible color contrasts
- Modern UI patterns (cards, buttons, forms)

### Development Experience

#### Hot Module Replacement
Vite's HMR will work seamlessly with SolidJS components and Convex client updates.

#### TypeScript Integration
Full TypeScript support with:
- Convex-generated types
- SolidJS component types
- Router type safety
- Authentication state typing

#### Environment Configuration
```typescript
// Environment variables
VITE_CONVEX_URL=https://your-convex-deployment.convex.cloud
VITE_APP_NAME=Convex SolidJS Boilerplate
```

This design provides a solid foundation for a modern, type-safe, and maintainable boilerplate application that developers can use as a starting point for their Convex + SolidJS projects.