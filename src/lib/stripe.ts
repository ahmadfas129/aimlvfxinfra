import Stripe from "stripe";

export function getStripeServerClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }

  return new Stripe(secretKey, {
  });
}

export const billingPlans = {
  starter: {
    planId: "starter",
    name: "Starter",
    price: 49,
    priceId: process.env.STRIPE_PRICE_STARTER ?? "price_starter",
  },
  professional: {
    planId: "professional",
    name: "Professional",
    price: 199,
    priceId: process.env.STRIPE_PRICE_PROFESSIONAL ?? "price_professional",
  },
  enterprise: {
    planId: "enterprise",
    name: "Enterprise",
    price: 599,
    priceId: process.env.STRIPE_PRICE_ENTERPRISE ?? "price_enterprise",
  },
} as const;

export type BillingPlanId = keyof typeof billingPlans;