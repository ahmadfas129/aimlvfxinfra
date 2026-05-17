"use client";

import { ArrowRight, CheckCircle2, CreditCard, Receipt } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { pricingPlans } from "@/lib/site";

const buttonClass =
  "inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700";

export function PricingPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge>Stripe billing</Badge>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight text-slate-950">Enterprise pricing for GPU cloud infrastructure.</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Subscription billing, invoice history, billing portal access, and upgrade paths are built into the platform.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card key={plan.name} className={`relative overflow-hidden p-6 ${plan.featured ? "border-blue-300 shadow-[0_30px_80px_rgba(37,99,235,0.14)]" : ""}`}>
            {plan.featured ? <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" /> : null}
            <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${plan.accent}`} />
            <div className="relative">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{plan.name}</h2>
                {plan.featured ? <Badge>Most popular</Badge> : null}
              </div>
              <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
              <div className="mt-6 text-5xl font-semibold text-slate-950">
                ${plan.price}
                <span className="text-base font-medium text-slate-500">{plan.interval}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`/api/stripe/checkout?planId=${plan.stripePriceId}`} className={buttonClass}>
                  Checkout <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a href="/api/stripe/portal" className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-slate-900 transition hover:bg-slate-50">
                  Billing portal
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><CreditCard className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Billing features</span></div>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Checkout sessions, subscription upgrades, billing portal, invoice tracking, webhook handling, and payment analytics are ready for production integration.
          </p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><Receipt className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">What happens after payment</span></div>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Stripe webhooks update the local subscription, record payments, and surface billing status in the admin and user dashboards.
          </p>
        </Card>
      </div>
    </main>
  );
}