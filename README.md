# Convex SolidJS Boilerplate

A modern web application boilerplate that combines [Convex](https://convex.dev) as the backend-as-a-service with [SolidJS](https://solidjs.com) as the frontend framework. Features magic link authentication, routing with SolidRouter, and styling with TailwindCSS.

## Features

- 🚀 **SolidJS** - Fast, reactive frontend framework with TypeScript support
- 🔐 **Magic Link Authentication** - Secure passwordless authentication via Convex Auth
- 🛣️ **SolidRouter** - Client-side routing with protected routes
- 🎨 **TailwindCSS v4** - Modern utility-first CSS framework
- 📱 **Responsive Design** - Mobile-first responsive components
- 🧪 **Testing Suite** - Comprehensive tests with Vitest and SolidJS Testing Library
- 🔄 **Hot Module Replacement** - Fast development with Vite
- 📦 **TypeScript** - Full type safety throughout the application

## Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn
- A [Convex](https://convex.dev) account

### Installation

1. **Clone and install dependencies:**
```bash
git clone <your-repo-url>
cd convex-solidjs-boilerplate
pnpm install
```

2. **Set up Convex:**
```bash
npx convex dev
```
This will create a new Convex project and update your `.env.local` file with the deployment URL.

3. **Configure authentication:**
   - Get a [Resend](https://resend.com) API key for sending magic link emails
   - Update the `.env` file with your configuration (see Environment Variables section)

4. **Start development server:**
```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Convex Auth Configuration
AUTH_RESEND_KEY="your-resend-api-key-here"
AUTH_EMAIL_FROM="noreply@yourdomain.com"
```

The `.env.local` file is automatically managed by Convex and contains:
```bash
CONVEX_DEPLOYMENT=dev:your-deployment-name
VITE_CONVEX_URL=https://your-deployment.convex.cloud
```

### Getting API Keys

1. **Resend API Key:**
   - Sign up at [resend.com](https://resend.com)
   - Go to API Keys section
   - Create a new API key
   - Add it to your `.env` file as `AUTH_RESEND_KEY`

2. **Email Domain:**
   - Use a domain you own for `AUTH_EMAIL_FROM`
   - For development, you can use any email address
   - For production, verify your domain with Resend

## Available Scripts

### Development
```bash
pnpm dev          # Start development server
pnpm start        # Alias for dev
```

### Building
```bash
pnpm build        # Build for production
pnpm serve        # Preview production build locally
```

### Testing
```bash
pnpm test         # Run tests in watch mode
pnpm test:run     # Run tests once
pnpm test:ui      # Run tests with UI
pnpm test:coverage # Run tests with coverage report
```

### Convex
```bash
npx convex dev    # Start Convex development environment
npx convex deploy # Deploy to production
npx convex dashboard # Open Convex dashboard
```

## Project Structure

```
src/
├── auth/                 # Authentication context and utilities
│   ├── AuthContext.tsx   # SolidJS auth provider
│   ├── index.ts         # Auth exports
│   └── routeUtils.ts    # Route protection utilities
├── components/          # Reusable UI components
│   ├── AuthButton.tsx   # Sign in/out button
│   ├── AuthCallback.tsx # Magic link callback handler
│   ├── MagicLinkForm.tsx # Email input form
│   ├── ProtectedRoute.tsx # Route protection wrapper
│   ├── HelloWorld.tsx   # Demo page component
│   └── ...             # Other UI components
├── hooks/              # Custom SolidJS hooks
├── utils/              # Utility functions
├── test/               # Test files
└── App.tsx             # Main application component

convex/
├── auth.ts             # Convex authentication configuration
├── schema.ts           # Database schema
└── users.ts            # User-related functions
```

## Authentication Flow

1. **Sign In:** User enters email on `/auth/signin`
2. **Magic Link:** System sends magic link to user's email
3. **Callback:** User clicks link, redirected to `/auth/callback`
4. **Authentication:** System validates token and signs in user
5. **Redirect:** User redirected to dashboard or intended page

## Available Routes

- `/` - Hello World demo page (public)
- `/auth/signin` - Magic link request form
- `/auth/callback` - Magic link callback handler
- `/dashboard` - Protected dashboard demo
- `/profile` - Protected user profile demo
- `/test` - Authentication testing page (development)
- `/error-demo` - Error handling demonstration

## Testing

The project includes comprehensive tests:

- **Unit Tests:** Authentication hooks, utilities, and components
- **Integration Tests:** Magic link flow and routing
- **Component Tests:** UI component behavior and rendering

Run tests with:
```bash
pnpm test           # Watch mode
pnpm test:run       # Single run
pnpm test:coverage  # With coverage
```

## Deployment

### Frontend Deployment

Build the application:
```bash
pnpm build
```

Deploy the `dist` folder to any static host provider:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

### Backend Deployment

Deploy your Convex backend:
```bash
npx convex deploy
```

Update your frontend environment variables with the production Convex URL.

## Learn More

- [SolidJS Documentation](https://solidjs.com)
- [Convex Documentation](https://docs.convex.dev)
- [SolidRouter Documentation](https://github.com/solidjs/solid-router)
- [TailwindCSS Documentation](https://tailwindcss.com)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

MIT License - see LICENSE file for details.
