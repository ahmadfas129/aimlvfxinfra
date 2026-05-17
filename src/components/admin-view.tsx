"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, BarChart3, Bell, Layers3, ShieldCheck, Users } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { adminStats, chartSeries } from "@/lib/site";

export function AdminView() {
  return (
    <DashboardShell scope="admin">
      <div className="grid gap-6 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="text-sm font-medium text-slate-500">{stat.label}</div>
            <div className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</div>
            <div className="mt-2 text-sm text-blue-700">{stat.delta}</div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.95fr]" id="metrics">
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><BarChart3 className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Revenue analytics</span></div>
          <div className="mt-4 h-80 rounded-3xl bg-slate-50 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartSeries}>
                <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="rgba(37,99,235,0.2)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><ShieldCheck className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Infrastructure health</span></div>
          <div className="mt-6 space-y-4">
            {[
              ["API uptime", "99.99%"],
              ["GPU fleet", "Healthy"],
              ["Latency", "42 ms"],
              ["Incident count", "0 open"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <span className="text-sm text-slate-600">{label}</span>
                <span className="font-semibold text-slate-950">{value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-6" id="users">
          <div className="flex items-center gap-2 text-blue-700"><Users className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Users</span></div>
          <div className="mt-4 space-y-3">
            {["admin@aimlvfxinfra.com", "engineer@studio.ai", "ops@cluster.net"].map((user) => (
              <div key={user} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">{user}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6" id="subscriptions">
          <div className="flex items-center gap-2 text-blue-700"><Layers3 className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Subscriptions</span></div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-4">Professional - Active - $199 / month</div>
            <div className="rounded-2xl bg-slate-50 p-4">Enterprise - Trial - Renewal pending</div>
            <div className="rounded-2xl bg-slate-50 p-4">Starter - Active - $49 / month</div>
          </div>
        </Card>
        <Card className="p-6" id="audit">
          <div className="flex items-center gap-2 text-blue-700"><AlertTriangle className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Audit logs</span></div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-4">Cluster scaling updated by admin</div>
            <div className="rounded-2xl bg-slate-50 p-4">Billing portal launched for finance role</div>
            <div className="rounded-2xl bg-slate-50 p-4">Kubernetes deployment rolled out successfully</div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]" id="security">
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><Bell className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Notifications center</span></div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-4">Email verification workflow available for new users.</div>
            <div className="rounded-2xl bg-slate-50 p-4">Password reset token generated for support request.</div>
            <div className="rounded-2xl bg-slate-50 p-4">Rate limiting active for auth and billing endpoints.</div>
          </div>
        </Card>
        <Card className="p-6">
          <CardTitle>Resource allocation</CardTitle>
          <CardDescription className="mt-1">Track quota, workload balance, and cluster mix across teams.</CardDescription>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["GPU hours assigned", "12.5k"],
              ["Rendering tasks", "148"],
              ["Teams onboarded", "12"],
              ["Open alerts", "2"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                <div className="mt-2 text-xl font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}