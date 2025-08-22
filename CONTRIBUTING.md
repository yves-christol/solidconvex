# Contributing to Convex SolidJS Boilerplate

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/convex-solidjs-boilerplate.git
   cd convex-solidjs-boilerplate
   ```
3. **Set up the development environment** following the [Developer Setup Guide](DEVELOPER_SETUP.md)

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Use descriptive branch names:
- `feature/add-user-profiles`
- `fix/magic-link-validation`
- `docs/update-readme`

### 2. Make Your Changes

- Follow the existing code style and patterns
- Write tests for new functionality
- Update documentation as needed
- Ensure TypeScript types are properly defined

### 3. Test Your Changes

```bash
# Run all tests
pnpm test:run

# Check TypeScript
pnpm type-check

# Check code style
pnpm lint

# Format code
pnpm format
```

### 4. Commit Your Changes

Use conventional commit messages:

```bash
git commit -m "feat: add user profile management"
git commit -m "fix: resolve magic link expiration issue"
git commit -m "docs: update setup instructions"
```

**Commit Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Create a pull request on GitHub with:
- Clear title and description
- Reference any related issues
- Include screenshots for UI changes
- List any breaking changes

## Code Guidelines

### TypeScript

- Use strict TypeScript configuration
- Define proper interfaces and types
- Avoid `any` type - use proper typing
- Export types that might be useful to consumers

### SolidJS

- Use SolidJS patterns and best practices
- Prefer `createSignal` and `createMemo` for reactive state
- Use `Show` and `For` components for conditional rendering
- Follow SolidJS naming conventions

### Styling

- Use TailwindCSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and typography
- Ensure accessibility (ARIA labels, keyboard navigation)

### Testing

- Write tests for new features and bug fixes
- Use descriptive test names
- Test both happy path and error cases
- Mock external dependencies (Convex, etc.)

## Project Structure

```
src/
├── auth/              # Authentication logic
├── components/        # Reusable UI components
├── hooks/            # Custom SolidJS hooks
├── utils/            # Utility functions
└── test/             # Test files
    ├── components/   # Component tests
    ├── unit/         # Unit tests
    ├── integration/  # Integration tests
    └── utils/        # Test utilities
```

### Adding New Components

1. **Create component file** in appropriate directory
2. **Export from index.ts** if it's a public component
3. **Add tests** in `src/test/components/`
4. **Update documentation** if needed

### Adding New Features

1. **Plan the feature** - consider impact on existing code
2. **Update types** - add TypeScript interfaces
3. **Implement incrementally** - small, focused commits
4. **Add comprehensive tests** - unit and integration
5. **Update documentation** - README, guides, etc.

## Testing Guidelines

### Unit Tests

Test individual functions and hooks:

```typescript
// src/test/unit/auth-utils.test.ts
import { describe, it, expect } from 'vitest';
import { validateEmail } from '../../utils/authUtils';

describe('validateEmail', () => {
  it('should validate correct email format', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  it('should reject invalid email format', () => {
    expect(validateEmail('invalid-email')).toBe(false);
  });
});
```

### Component Tests

Test component behavior and rendering:

```typescript
// src/test/components/AuthButton.test.tsx
import { render, screen } from '@solidjs/testing-library';
import { AuthButton } from '../../components/AuthButton';

describe('AuthButton', () => {
  it('should render sign in button when not authenticated', () => {
    render(() => <AuthButton />);
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });
});
```

### Integration Tests

Test complete user flows:

```typescript
// src/test/integration/auth-flow.test.tsx
describe('Authentication Flow', () => {
  it('should complete magic link authentication', async () => {
    // Test the complete flow from email input to authentication
  });
});
```

## Documentation

### Code Documentation

- Add JSDoc comments for public functions
- Document complex logic with inline comments
- Keep comments up-to-date with code changes

### README Updates

When adding features:
- Update feature list
- Add new environment variables
- Update setup instructions if needed
- Add usage examples

### API Documentation

For new Convex functions:
- Document parameters and return types
- Add usage examples
- Note any authentication requirements

## Pull Request Guidelines

### Before Submitting

- [ ] All tests pass (`pnpm test:run`)
- [ ] TypeScript compiles without errors (`pnpm type-check`)
- [ ] Code follows style guidelines (`pnpm lint`)
- [ ] Documentation is updated
- [ ] Commit messages follow conventional format

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added for new functionality
```

## Issue Guidelines

### Bug Reports

Include:
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, browser, Node version)
- Error messages and stack traces
- Screenshots if applicable

### Feature Requests

Include:
- Clear description of the feature
- Use case and motivation
- Proposed implementation approach
- Any breaking changes

## Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):
- `MAJOR`: Breaking changes
- `MINOR`: New features (backward compatible)
- `PATCH`: Bug fixes (backward compatible)

### Release Checklist

- [ ] Update version in `package.json`
- [ ] Update CHANGELOG.md
- [ ] Create release notes
- [ ] Tag release in Git
- [ ] Deploy to production

## Getting Help

- **Documentation**: Check existing docs first
- **Issues**: Search existing issues before creating new ones
- **Discussions**: Use GitHub Discussions for questions
- **Discord**: Join the SolidJS or Convex community

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Follow the project's coding standards

Thank you for contributing! 🚀