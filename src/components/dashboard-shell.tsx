"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bell, CloudCog, CreditCard, Gauge, Layers3, Lock, Menu, ShieldCheck, Users } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: Gauge },
  { label: "GPU Clusters", href: "/dashboard#clusters", icon: CloudCog },
  { label: "Compute Jobs", href: "/dashboard#jobs", icon: Layers3 },
  { label: "Billing", href: "/dashboard#billing", icon: CreditCard },
  { label: "Notifications", href: "/dashboard#notifications", icon: Bell },
];

const adminNavigation = [
  { label: "Admin Overview", href: "/admin", icon: Gauge },
  { label: "Users", href: "/admin#users", icon: Users },
  { label: "Subscriptions", href: "/admin#subscriptions", icon: CreditCard },
  { label: "Metrics", href: "/admin#metrics", icon: BarChart3 },
  { label: "Audit Logs", href: "/admin#audit", icon: ShieldCheck },
  { label: "Security", href: "/admin#security", icon: Lock },
];

export function DashboardShell({
  children,
  scope,
}: {
  children: React.ReactNode;
  scope: "user" | "admin";
}) {
  const pathname = usePathname();
  const items = scope === "admin" ? adminNavigation : navigation;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-80 border-r border-slate-200 bg-white/80 p-6 backdrop-blur-xl xl:flex xl:flex-col">
          <LogoMark />
          <div className="mt-8 space-y-2">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-700",
                    pathname === item.href ? "bg-blue-50 text-blue-700" : "text-slate-600",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-auto rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 p-5 text-white shadow-xl shadow-blue-500/20">
            <div className="text-sm uppercase tracking-[0.22em] text-blue-100">Platform status</div>
            <div className="mt-3 text-3xl font-semibold">Healthy</div>
            <p className="mt-2 text-sm text-blue-50/90">All control planes are green across GPU, API, and billing services.</p>
            <Button className="mt-5 w-full bg-white text-slate-900 hover:bg-blue-50">View status</Button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/85 px-4 py-4 backdrop-blur-xl lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 xl:hidden">
                <Button variant="outline" size="icon" className="rounded-2xl">
                  <Menu className="h-4 w-4" />
                </Button>
                <LogoMark />
              </div>
              <div className="hidden xl:block">
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.22em]">{scope === "admin" ? "Admin console" : "User dashboard"}</div>
                <div className="text-2xl font-semibold text-slate-950">{scope === "admin" ? "Infrastructure operations" : "Workload command center"}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500 md:block">
                  Signed in as platform operator
                </div>
                <Button variant="outline" className="rounded-full">Notifications</Button>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}