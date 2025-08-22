# Developer Setup Guide

This guide will help you set up the Convex SolidJS Boilerplate for development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** - [Download from nodejs.org](https://nodejs.org/)
- **pnpm** (recommended) - Install with `npm install -g pnpm`
- **Git** - [Download from git-scm.com](https://git-scm.com/)

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd convex-solidjs-boilerplate
```

### 2. Install Dependencies

```bash
pnpm install
```

If you prefer npm or yarn:
```bash
npm install
# or
yarn install
```

### 3. Set Up Convex Backend

#### Create Convex Account
1. Go to [convex.dev](https://convex.dev)
2. Sign up for a free account
3. Install Convex CLI globally (optional): `npm install -g convex`

#### Initialize Convex Project
```bash
npx convex dev
```

This command will:
- Prompt you to log in to Convex
- Create a new Convex project
- Generate a `.env.local` file with your deployment URL
- Start the Convex development server

### 4. Configure Authentication

#### Get Resend API Key
1. Sign up at [resend.com](https://resend.com)
2. Navigate to the API Keys section
3. Create a new API key
4. Copy the API key

#### Set Up Environment Variables
Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` and add your configuration:
```bash
# Convex Auth Configuration
AUTH_RESEND_KEY="re_your_actual_api_key_here"
AUTH_EMAIL_FROM="noreply@yourdomain.com"
```

**Important Notes:**
- Replace `"re_your_actual_api_key_here"` with your actual Resend API key
- Use a domain you own for `AUTH_EMAIL_FROM`
- For development, any email address will work
- The `.env.local` file is automatically managed by Convex

### 5. Start Development

#### Terminal 1: Start Convex Backend
```bash
npx convex dev
```
Keep this running - it watches for changes to your Convex functions.

#### Terminal 2: Start Frontend Development Server
```bash
pnpm dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

### 6. Verify Setup

1. **Open the application** in your browser
2. **Navigate to the sign-in page** (`/auth/signin`)
3. **Enter your email address** and request a magic link
4. **Check your email** for the magic link
5. **Click the magic link** to authenticate
6. **Verify you're redirected** to the dashboard

## Development Workflow

### File Structure Overview

```
├── src/
│   ├── auth/              # Authentication logic
│   ├── components/        # UI components
│   ├── hooks/            # Custom SolidJS hooks
│   ├── utils/            # Utility functions
│   └── test/             # Test files
├── convex/               # Backend functions and schema
├── .env                  # Environment variables (create this)
├── .env.local           # Convex deployment config (auto-generated)
└── package.json         # Project configuration
```

### Key Development Commands

```bash
# Development
pnpm dev                 # Start frontend dev server
npx convex dev          # Start Convex backend

# Testing
pnpm test               # Run tests in watch mode
pnpm test:run           # Run tests once
pnpm test:coverage      # Run with coverage

# Code Quality
pnpm lint               # Check code style
pnpm lint:fix           # Fix code style issues
pnpm format             # Format code
pnpm type-check         # Check TypeScript types

# Building
pnpm build              # Build for production
pnpm preview            # Preview production build
```

### Making Changes

#### Frontend Changes
- Edit files in `src/`
- Changes are automatically hot-reloaded
- TypeScript errors appear in the terminal and browser

#### Backend Changes
- Edit files in `convex/`
- Convex dev server automatically redeploys functions
- Check the Convex dashboard for function logs

#### Database Schema Changes
- Edit `convex/schema.ts`
- Changes are automatically applied in development
- Use `npx convex dashboard` to view data

## Common Development Tasks

### Adding New Routes

1. **Create component** in `src/components/`
2. **Add route** in `src/App.tsx`
3. **Add navigation link** in `src/components/Navigation.tsx` (if needed)

Example:
```tsx
// In App.tsx
<Route path="/new-page" component={() => (
  <Layout>
    <NewPageComponent />
  </Layout>
)} />
```

### Adding Protected Routes

Wrap your component with `ProtectedRoute`:
```tsx
<Route path="/protected" component={() => (
  <Layout>
    <ProtectedRoute>
      <ProtectedPageComponent />
    </ProtectedRoute>
  </Layout>
)} />
```

### Adding New Convex Functions

1. **Create function** in `convex/` directory
2. **Export from** `convex/_generated/api.js` (auto-generated)
3. **Use in frontend** with `useQuery` or `useMutation`

Example:
```typescript
// convex/messages.ts
import { query } from "./_generated/server";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("messages").collect();
  },
});

// In component
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

const messages = useQuery(api.messages.list);
```

### Writing Tests

Tests are located in `src/test/` and organized by type:
- `unit/` - Unit tests for hooks and utilities
- `components/` - Component tests
- `integration/` - Integration tests

Run tests with:
```bash
pnpm test        # Watch mode
pnpm test:run    # Single run
```

## Troubleshooting

### Common Issues

#### "Convex deployment not found"
- Ensure `npx convex dev` is running
- Check that `.env.local` exists and has correct `CONVEX_DEPLOYMENT`

#### "Magic link emails not sending"
- Verify `AUTH_RESEND_KEY` in `.env` is correct
- Check Resend dashboard for API usage and errors
- Ensure `AUTH_EMAIL_FROM` uses a valid domain

#### "Module not found" errors
- Run `pnpm install` to ensure all dependencies are installed
- Clear cache with `pnpm clean` and reinstall

#### TypeScript errors
- Run `pnpm type-check` to see all TypeScript errors
- Ensure all imports are correct
- Check that Convex types are generated with `npx convex dev`

### Getting Help

1. **Check the logs** in both terminal windows
2. **Open Convex dashboard** with `npx convex dashboard`
3. **Check browser console** for frontend errors
4. **Review test output** with `pnpm test:run`

### Useful Resources

- [SolidJS Documentation](https://solidjs.com)
- [Convex Documentation](https://docs.convex.dev)
- [Convex Auth Documentation](https://labs.convex.dev/auth)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Vitest Documentation](https://vitest.dev)

## Production Deployment

### Frontend Deployment

1. **Build the application:**
```bash
pnpm build
```

2. **Deploy `dist/` folder** to your hosting provider:
   - Vercel: `npx vercel`
   - Netlify: Drag and drop `dist/` folder
   - Cloudflare Pages: Connect your Git repository

### Backend Deployment

1. **Deploy Convex functions:**
```bash
npx convex deploy --prod
```

2. **Update environment variables** in your hosting provider with the production Convex URL

3. **Configure custom domain** (optional) in Convex dashboard

### Environment Variables for Production

Ensure these are set in your hosting provider:
```bash
VITE_CONVEX_URL=https://your-prod-deployment.convex.cloud
```

The backend environment variables (`AUTH_RESEND_KEY`, `AUTH_EMAIL_FROM`) are configured in the Convex dashboard under Settings > Environment Variables.

## Next Steps

Once you have the boilerplate running:

1. **Customize the design** - Update TailwindCSS classes and components
2. **Add your features** - Build on top of the authentication foundation
3. **Configure your domain** - Set up custom domains for production
4. **Add monitoring** - Integrate error tracking and analytics
5. **Optimize performance** - Add caching and optimize bundle size

Happy coding! 🚀