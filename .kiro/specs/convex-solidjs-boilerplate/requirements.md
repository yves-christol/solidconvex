# Requirements Document

## Introduction

This feature involves creating a modern web application boilerplate that combines Convex as the backend-as-a-service with SolidJS as the frontend framework. The boilerplate will include routing capabilities through SolidRouter, styling with TailwindCSS, and a complete authentication system. Since Convex provides authentication components for React but not SolidJS, custom authentication components need to be built to bridge this gap while maintaining the same functionality and user experience.

## Requirements

### Requirement 1

**User Story:** As a developer, I want a complete boilerplate application setup, so that I can quickly start building applications with Convex and SolidJS without manual configuration.

#### Acceptance Criteria

1. WHEN the boilerplate is initialized THEN the system SHALL include Convex backend configuration
2. WHEN the boilerplate is initialized THEN the system SHALL include SolidJS frontend with TypeScript support
3. WHEN the boilerplate is initialized THEN the system SHALL include SolidRouter for client-side routing
4. WHEN the boilerplate is initialized THEN the system SHALL include TailwindCSS for styling
5. WHEN the boilerplate is initialized THEN the system SHALL have proper build and development scripts configured

### Requirement 2

**User Story:** As a user, I want to request access via email, so that I can securely access the application without managing passwords.

#### Acceptance Criteria

1. WHEN a user provides a valid email address THEN the system SHALL send a magic link to that email
2. WHEN a user provides an invalid email format THEN the system SHALL display validation error
3. WHEN a user requests a magic link THEN the system SHALL display confirmation that email was sent
4. WHEN a user clicks a valid magic link THEN the system SHALL authenticate the user automatically
5. WHEN a user clicks an expired magic link THEN the system SHALL display an error and prompt for new request

### Requirement 3

**User Story:** As a user, I want to access the application through magic links, so that I can sign in securely without remembering passwords.

#### Acceptance Criteria

1. WHEN a user clicks a valid magic link THEN the system SHALL authenticate the user
2. WHEN a user clicks an invalid or expired magic link THEN the system SHALL display an error message
3. WHEN a user is authenticated via magic link THEN the system SHALL redirect to the dashboard or home page
4. WHEN a user session expires THEN the system SHALL redirect to the login page
5. WHEN a user closes and reopens the application THEN the system SHALL maintain authentication state if session is valid

### Requirement 4

**User Story:** As a user, I want to sign out of my account, so that I can protect my account when using shared devices.

#### Acceptance Criteria

1. WHEN a user clicks sign out THEN the system SHALL clear the authentication session
2. WHEN a user signs out THEN the system SHALL redirect to the login page
3. WHEN a user signs out THEN the system SHALL clear any cached user data
4. WHEN a user is signed out THEN the system SHALL prevent access to protected routes

### Requirement 5

**User Story:** As a developer, I want SolidJS authentication components that work with Convex, so that I can implement authentication without building everything from scratch.

#### Acceptance Criteria

1. WHEN using the authentication provider THEN the system SHALL integrate seamlessly with Convex authentication
2. WHEN using authentication hooks THEN the system SHALL provide reactive user state management
3. WHEN using authentication components THEN the system SHALL handle loading and error states
4. WHEN authentication state changes THEN the system SHALL update the UI reactively
5. WHEN components are used THEN the system SHALL provide TypeScript support with proper types

### Requirement 6

**User Story:** As a user, I want protected routes that require authentication, so that sensitive content is only accessible to authenticated users.

#### Acceptance Criteria

1. WHEN an unauthenticated user accesses a protected route THEN the system SHALL redirect to login page
2. WHEN an authenticated user accesses a protected route THEN the system SHALL display the requested content
3. WHEN user authentication expires on a protected route THEN the system SHALL redirect to login page
4. WHEN user navigates between protected routes THEN the system SHALL maintain authentication state
5. WHEN authentication is restored THEN the system SHALL redirect back to the originally requested route

### Requirement 7

**User Story:** As a user, I want to see a demonstration page, so that I can understand how authentication affects the user experience.

#### Acceptance Criteria

1. WHEN an unauthenticated user visits the hello world page THEN the system SHALL display a welcome message for guests
2. WHEN an authenticated user visits the hello world page THEN the system SHALL display a personalized welcome message with user information
3. WHEN the page loads THEN the system SHALL clearly show the current authentication status
4. WHEN authentication state changes THEN the system SHALL update the page content reactively
5. WHEN the page is displayed THEN the system SHALL provide clear navigation options based on authentication state

### Requirement 8

**User Story:** As a developer, I want a clean project structure, so that the codebase is maintainable and follows best practices.

#### Acceptance Criteria

1. WHEN examining the project structure THEN the system SHALL separate concerns into logical directories
2. WHEN examining the code THEN the system SHALL follow SolidJS and TypeScript best practices
3. WHEN examining the authentication code THEN the system SHALL be modular and reusable
4. WHEN examining the styling THEN the system SHALL use TailwindCSS utility classes consistently
5. WHEN examining the routing THEN the system SHALL have clear route definitions and navigation structure