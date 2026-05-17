"use client";

import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bell, Database, Gauge, ServerCog, Workflow } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { dashboardStats, chartSeries } from "@/lib/site";

export function DashboardView() {
  return (
    <DashboardShell scope="user">
      <div className="grid gap-6 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="text-sm font-medium text-slate-500">{stat.label}</div>
            <div className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</div>
            <div className="mt-2 text-sm text-blue-700">{stat.change}</div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6" id="clusters">
          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle>GPU utilization</CardTitle>
              <CardDescription className="mt-1">Cluster utilization across the last seven days.</CardDescription>
            </div>
            <Gauge className="h-5 w-5 text-blue-600" />
          </div>
          <div className="mt-6 h-80 rounded-3xl bg-slate-50 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartSeries}>
                <defs>
                  <linearGradient id="dashboardUtilization" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="utilization" stroke="#2563EB" strokeWidth={3} fill="url(#dashboardUtilization)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6" id="jobs">
          <CardTitle>Compute queue</CardTitle>
          <CardDescription className="mt-1">Training, inference, and VFX jobs ready for launch.</CardDescription>
          <div className="mt-6 space-y-4">
            {[
              ["Mistral-8x7B training", "Queued", "2:14 ETA"],
              ["Stable Diffusion inference", "Running", "GPU-12 / 95%"],
              ["Render farm batch", "Scaling", "48 nodes"],
            ].map(([title, status, detail]) => (
              <div key={title} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                <div>
                  <div className="font-medium text-slate-950">{title}</div>
                  <div className="text-sm text-slate-500">{detail}</div>
                </div>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">{status}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-6" id="billing">
          <CardTitle>Billing summary</CardTitle>
          <CardDescription className="mt-1">Stripe subscriptions, spend, and invoice history.</CardDescription>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["Current plan", "Professional"],
              ["Monthly spend", "$199"],
              ["Next invoice", "May 30"],
              ["Invoices", "12"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                <div className="mt-2 text-xl font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6" id="notifications">
          <div className="flex items-center gap-2 text-blue-700">
            <Bell className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-[0.18em]">Notifications</span>
          </div>
          <div className="mt-6 space-y-4">
            {[
              "GPU cluster west-2 health degraded for 2 minutes",
              "A new AI training run completed with 96% goodput",
              "Billing portal opened by user in finance group",
            ].map((message) => (
              <div key={message} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                {message}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><ServerCog className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">CPU analytics</span></div>
          <div className="mt-4 h-64 rounded-3xl bg-slate-50 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartSeries}>
                <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="cpu" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><Database className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Memory usage</span></div>
          <div className="mt-4 h-64 rounded-3xl bg-slate-50 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartSeries}>
                <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="memory" stroke="#06B6D4" fill="rgba(6,182,212,0.18)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2 text-blue-700"><Workflow className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Resource controls</span></div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-4">Auto-scale GPU pool: Enabled</div>
            <div className="rounded-2xl bg-slate-50 p-4">Training priority: High</div>
            <div className="rounded-2xl bg-slate-50 p-4">Team quota: 12,480 GPU hours</div>
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}