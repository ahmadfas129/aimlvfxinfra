import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Billing canceled",
};

export default function BillingCancelPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16 lg:px-8">
      <Card className="w-full p-8 text-center">
        <AlertTriangle className="mx-auto h-14 w-14 text-amber-500" />
        <h1 className="mt-6 text-3xl font-semibold">Checkout canceled</h1>
        <p className="mt-3 text-slate-600">No charge was created. You can choose a plan again anytime from the pricing page.</p>
        <div className="mt-8">
          <Link href="/pricing" className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white">Back to pricing</Link>
        </div>
      </Card>
    </main>
  );
}