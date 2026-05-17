import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripeServerClient } from "@/lib/stripe";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const incomingHeaders = await headers();
  const signature =
    incomingHeaders.get("stripe-signature") || request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  const stripe = getStripeServerClient();
  const payload = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    return NextResponse.json({ error: `Invalid webhook: ${(error as Error).message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_email ?? undefined;

    if (email) {
      const user = await prisma.user.findUnique({ where: { email } });

      if (user) {
        const plan = await prisma.pricingPlan.findFirst({
          where: { key: (session.metadata?.planId ?? "starter").toLowerCase() },
        });

        await prisma.subscription.upsert({
          where: { stripeSubscriptionId: session.subscription?.toString() ?? session.id },
          update: {
            status: "ACTIVE",
            stripeCustomerId: session.customer?.toString() ?? user.stripeCustomerId ?? undefined,
          },
          create: {
            userId: user.id,
            pricingPlanId: plan?.id,
            status: "ACTIVE",
            stripeCustomerId: session.customer?.toString() ?? user.stripeCustomerId ?? undefined,
            stripeSubscriptionId: session.subscription?.toString() ?? session.id,
          },
        });
      }
    }
  }

  if (event.type === "invoice.payment_succeeded") {
    const invoice = event.data.object as Stripe.Invoice;
    const customerId = invoice.customer?.toString();

    if (customerId) {
      const user = await prisma.user.findFirst({ where: { stripeCustomerId: customerId } });

      if (user) {
        await prisma.payment.create({
          data: {
            userId: user.id,
            stripePaymentIntentId: (invoice as any).payment_intent?.toString() ?? invoice.id,
            amountCents: invoice.amount_paid,
            currency: invoice.currency,
            status: "SUCCEEDED",
            description: invoice.description ?? "Subscription payment",
            paidAt: new Date(),
          },
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}