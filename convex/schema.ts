import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  dvisionSelections: defineTable({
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
    selectedAt: v.number(),
  }).index("by_selectedAt", ["selectedAt"]),
});
