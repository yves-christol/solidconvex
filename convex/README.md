# Convex Backend Configuration

This directory contains the Convex backend configuration for the SolidJS boilerplate application.

## Files Overview

- `schema.ts` - Database schema definition with tables for users, auth sessions, accounts, and verification tokens
- `auth.ts` - Convex Auth configuration with Email provider for magic link authentication
- `users.ts` - User management functions (current user, profile updates)
- `authHelpers.ts` - Helper functions for authentication status and magic link sending
- `http.ts` - HTTP routes configuration for authentication endpoints

## Authentication Setup

The backend is configured with:
- Email-based magic link authentication using Convex Auth
- User management with email and optional name fields
- Session management with secure tokens
- Verification token handling for magic links

## Environment Variables Required

Make sure to set these environment variables:
- `AUTH_RESEND_KEY` - Your Resend API key for sending emails
- `AUTH_EMAIL_FROM` - The email address to send magic links from

## Database Schema

The schema includes:
- `users` table with email and name fields
- `authSessions` table for session management
- `authAccounts` table for provider account linking
- `verificationTokens` table for magic link tokens

All tables have appropriate indexes for efficient querying.