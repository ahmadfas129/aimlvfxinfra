import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Billing success",
};

export default function BillingSuccessPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16 lg:px-8">
      <Card className="w-full p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
        <h1 className="mt-6 text-3xl font-semibold">Subscription activated</h1>
        <p className="mt-3 text-slate-600">Your Stripe checkout completed successfully. Subscription status will update in the dashboard after webhook processing.</p>
        <div className="mt-8">
          <Link href="/dashboard" className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white">Go to dashboard</Link>
        </div>
      </Card>
    </main>
  );
}