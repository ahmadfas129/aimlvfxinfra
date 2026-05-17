import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { billingPlans, getStripeServerClient } from "@/lib/stripe";
import { prisma } from "@/lib/db";
import { pricingPlans } from "@/lib/site";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const planId = url.searchParams.get("planId");
  // Try to find a configured billing plan by price id
  let selectedPlan = Object.values(billingPlans).find((plan) => plan.priceId === planId);

  // If no configured plan found, try to match a site pricing plan (placeholders)
  let dynamicPriceId: string | undefined = undefined;
  if (!selectedPlan) {
    const sitePlan = pricingPlans.find(
      (p) => p.stripePriceId === planId || p.name.toLowerCase() === (planId ?? "").toLowerCase()
    );

    if (!sitePlan) {
      return NextResponse.json({ error: "Invalid pricing plan" }, { status: 400 });
    }

    // create a product and price on-the-fly using Stripe, then use that price id
    const stripeTmp = getStripeServerClient();
    const product = await stripeTmp.products.create({
      name: sitePlan.name,
      description: sitePlan.description,
    });

    const price = await stripeTmp.prices.create({
      unit_amount: Math.round(sitePlan.price * 100),
      currency: "usd",
      recurring: { interval: "month" },
      product: product.id,
    });

    dynamicPriceId = price.id;
  }

  const session = await getServerSession(authOptions);
  const stripe = getStripeServerClient();
  const origin = url.origin;

  // ensure the price exists in Stripe; if it's missing (placeholder), create a product+price
  let priceToUse = dynamicPriceId ?? selectedPlan?.priceId ?? planId ?? undefined;
  if (selectedPlan && !dynamicPriceId && priceToUse) {
    try {
      await stripe.prices.retrieve(priceToUse as string);
    } catch (err) {
      const product = await stripe.products.create({
        name: (selectedPlan as any).name ?? (selectedPlan as any).planId ?? "Subscription",
        description: (selectedPlan as any).description ?? undefined,
      });

      const price = await stripe.prices.create({
        unit_amount: Math.round(((selectedPlan as any).price ?? 0) * 100),
        currency: "usd",
        recurring: { interval: "month" },
        product: product.id,
      });

      priceToUse = price.id;
    }
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: session?.user?.email ?? undefined,
    line_items: [
      {
        price: priceToUse,
        quantity: 1,
      },
    ],
    metadata: {
      planId: (selectedPlan as any)?.planId ?? planId ?? "guest",
      userId: session?.user?.id ?? "guest",
    },
    success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/billing/cancel`,
  });

  return NextResponse.redirect(checkoutSession.url ?? `${origin}/pricing`);
}