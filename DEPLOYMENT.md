# Deployment Guide

This guide covers deploying your Convex SolidJS Boilerplate to production.

## Overview

The application consists of two parts:
- **Frontend**: SolidJS application (static files)
- **Backend**: Convex functions and database

## Prerequisites

- Completed development setup
- Production-ready Resend account with verified domain
- Hosting provider account (Vercel, Netlify, etc.)

## Backend Deployment (Convex)

### 1. Deploy Convex Functions

```bash
# Deploy to production
npx convex deploy --prod
```

This will:
- Create a production Convex deployment
- Deploy all functions from `convex/` directory
- Provide a production URL (e.g., `https://your-prod.convex.cloud`)

### 2. Configure Production Environment Variables

In the [Convex Dashboard](https://dashboard.convex.dev):

1. Navigate to your production deployment
2. Go to **Settings** → **Environment Variables**
3. Add the following variables:

```bash
AUTH_RESEND_KEY=re_your_production_api_key
AUTH_EMAIL_FROM=noreply@yourdomain.com
```

**Important**: Use your production Resend API key and a verified domain.

### 3. Verify Backend Deployment

- Check the Convex dashboard for successful function deployment
- Test authentication functions in the dashboard
- Verify environment variables are set correctly

## Frontend Deployment

### Option 1: Vercel (Recommended)

#### Automatic Deployment (Git Integration)

1. **Connect Repository:**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Vercel will auto-detect the SolidJS project

2. **Configure Environment Variables:**
   ```bash
   VITE_CONVEX_URL=https://your-prod-deployment.convex.cloud
   ```

3. **Deploy:**
   - Vercel will automatically build and deploy
   - Your app will be available at `https://your-app.vercel.app`

#### Manual Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Build the project
pnpm build

# Deploy
vercel --prod
```

### Option 2: Netlify

#### Drag and Drop Deployment

1. **Build locally:**
   ```bash
   pnpm build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist/` folder to the deploy area
   - Configure environment variables in site settings

#### Git Integration

1. **Connect repository** in Netlify dashboard
2. **Configure build settings:**
   - Build command: `pnpm build`
   - Publish directory: `dist`
3. **Add environment variables:**
   ```bash
   VITE_CONVEX_URL=https://your-prod-deployment.convex.cloud
   ```

### Option 3: Cloudflare Pages

1. **Connect repository** in Cloudflare Pages
2. **Configure build settings:**
   - Build command: `pnpm build`
   - Build output directory: `dist`
3. **Add environment variables** in Pages settings

### Option 4: Static Hosting

For any static hosting provider:

1. **Build the project:**
   ```bash
   pnpm build
   ```

2. **Upload `dist/` folder** to your hosting provider

3. **Configure environment variables** (if supported)

## Post-Deployment Configuration

### 1. Update CORS Settings (if needed)

In Convex dashboard, configure allowed origins:
- Add your production domain
- Remove development URLs for security

### 2. Configure Custom Domain (Optional)

#### For Convex:
- In Convex dashboard, go to Settings → Domains
- Add your custom domain
- Update DNS records as instructed

#### For Frontend:
- Configure custom domain in your hosting provider
- Update SSL certificates if needed

### 3. Verify Email Configuration

Test the magic link flow:
1. Visit your production site
2. Request a magic link with your email
3. Check that emails are delivered
4. Verify the authentication flow works

## Environment Variables Summary

### Development (.env)
```bash
AUTH_RESEND_KEY="re_dev_key"
AUTH_EMAIL_FROM="dev@yourdomain.com"
```

### Production

**Convex Dashboard:**
```bash
AUTH_RESEND_KEY="re_prod_key"
AUTH_EMAIL_FROM="noreply@yourdomain.com"
```

**Frontend Hosting:**
```bash
VITE_CONVEX_URL="https://your-prod.convex.cloud"
```

## Monitoring and Maintenance

### 1. Set Up Error Monitoring

Consider integrating:
- [Sentry](https://sentry.io) for error tracking
- [LogRocket](https://logrocket.com) for session replay
- [Convex Analytics](https://docs.convex.dev/production/analytics) for backend monitoring

### 2. Performance Monitoring

- Use your hosting provider's analytics
- Monitor Convex function performance in dashboard
- Set up uptime monitoring

### 3. Regular Updates

```bash
# Update dependencies
pnpm update

# Redeploy backend
npx convex deploy --prod

# Redeploy frontend (if not using Git integration)
pnpm build && vercel --prod
```

## Troubleshooting

### Common Issues

#### "Authentication not working in production"
- Verify `VITE_CONVEX_URL` points to production deployment
- Check Convex environment variables are set
- Ensure Resend API key is valid and domain is verified

#### "Magic links not sending"
- Verify Resend API key in Convex dashboard
- Check email domain is verified with Resend
- Review Resend logs for delivery issues

#### "Build failures"
- Ensure all dependencies are in `package.json`
- Check TypeScript errors with `pnpm type-check`
- Verify environment variables are set correctly

#### "CORS errors"
- Add your production domain to Convex CORS settings
- Ensure HTTPS is used for production

### Getting Help

1. **Check deployment logs** in your hosting provider
2. **Review Convex dashboard** for backend errors
3. **Test locally** with production environment variables
4. **Check browser console** for frontend errors

## Security Considerations

### 1. Environment Variables
- Never commit `.env` files to Git
- Use different API keys for development and production
- Regularly rotate API keys

### 2. Domain Verification
- Verify your email domain with Resend
- Use HTTPS for all production traffic
- Configure proper CORS settings

### 3. Access Control
- Review Convex function permissions
- Implement proper user authorization
- Monitor authentication logs

## Scaling Considerations

### 1. Convex Limits
- Review [Convex pricing](https://convex.dev/pricing) for usage limits
- Monitor function execution time and frequency
- Optimize database queries for performance

### 2. Frontend Performance
- Enable compression in hosting provider
- Configure CDN for static assets
- Monitor Core Web Vitals

### 3. Email Delivery
- Monitor Resend usage and limits
- Consider email rate limiting for abuse prevention
- Set up proper SPF/DKIM records for deliverability

## Rollback Strategy

### 1. Frontend Rollback
- Most hosting providers support instant rollback to previous deployments
- Keep previous build artifacts for manual rollback

### 2. Backend Rollback
```bash
# List deployments
npx convex deployments list

# Rollback to previous deployment
npx convex deployments rollback <deployment-id>
```

### 3. Database Migrations
- Convex handles schema migrations automatically
- Test schema changes in development first
- Consider backup strategies for critical data

---

**Need help?** Check the [Convex documentation](https://docs.convex.dev) or reach out to the community on [Discord](https://discord.gg/convex).