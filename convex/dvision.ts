import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

/**
 * Returns the most recently confirmed DVision package selection so everyone
 * with access to /dvision sees the live agreed choice immediately.
 */
export const getLatestSelection = queryGeneric({
  args: {},
  handler: async (ctx) => {
    const latest = await ctx.db
      .query("dvisionSelections")
      .withIndex("by_selectedAt")
      .order("desc")
      .first();
    return latest ?? null;
  },
});

/**
 * Persists a confirmed DVision package selection (called from the server
 * action after password-session verification).
 */
export const recordSelection = mutationGeneric({
  args: {
    tierId: v.union(v.literal("starter"), v.literal("pro"), v.literal("ultra")),
    tierName: v.string(),
    period: v.union(v.literal("launch"), v.literal("yearly")),
    months: v.number(),
    brandingPrice: v.number(),
    websitePrice: v.number(),
    marketingMonthly: v.number(),
    marketingTotal: v.number(),
    baseTotal: v.number(),
    discountPercent: v.number(),
    finalTotal: v.number(),
    note: v.optional(v.string()),
    emailSent: v.boolean(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("dvisionSelections", {
      ...args,
      selectedAt: Date.now(),
    });
    return id;
  },
});
