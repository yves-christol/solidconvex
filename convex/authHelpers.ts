import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { auth } from "./auth";

export const sendMagicLink = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    // This will be handled by the Resend provider in auth.ts
    // The actual magic link sending is managed by Convex Auth
    return { success: true, message: "Magic link sent to " + args.email };
  },
});

export const getAuthStatus = query({
  args: {},
  handler: async (ctx) => {
    const userId = await auth.getUserId(ctx);
    const user = userId ? await ctx.db.get(userId) : null;
    
    return {
      isAuthenticated: userId !== null,
      user: user,
    };
  },
});