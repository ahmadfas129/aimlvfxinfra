"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Gauge,
  Lock,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  chartSeries,
  enterpriseSignals,
  faqs,
  heroStats,
  platformHighlights,
  pricingPlans,
  serviceRows,
  testimonials,
  workflowSteps,
} from "@/lib/site";

const chartColors = {
  utilization: "#2563EB",
  revenue: "#06B6D4",
};

const primaryButtonClass =
  "inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700";

const secondaryButtonClass =
  "inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-medium text-slate-900 transition hover:bg-slate-50";

export function MarketingHome() {
  return (
    <main className="overflow-hidden text-slate-900">
      <section className="relative isolate border-b border-slate-200/70 bg-white">
        <div className="absolute inset-0 -z-10 hero-glow" />
        <div className="enterprise-grid absolute inset-0 -z-20 opacity-[0.28]" />
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-20 pt-6 lg:px-8">
          <header className="flex items-center justify-between gap-4 rounded-full border border-slate-200 bg-white/75 px-4 py-3 backdrop-blur-xl lg:px-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-500/25">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.22em] text-slate-700">AIMLVFXInfra</p>
                <p className="text-xs text-slate-500">Cloud GPU intelligence</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
              <a href="#platform">Platform</a>
              <a href="#solutions">Solutions</a>
              <a href="#analytics">Analytics</a>
              <a href="/pricing">Pricing</a>
              <a href="/dashboard">Dashboard</a>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className={secondaryButtonClass + " hidden md:inline-flex"}>
                Login
              </Link>
              <Link href="/signup" className={primaryButtonClass}>
                Request access <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </header>

          <div className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div className="max-w-3xl">
              <Badge>Enterprise AI cloud platform</Badge>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-6 text-5xl font-semibold leading-[0.98] tracking-tight text-balance text-slate-950 sm:text-6xl lg:text-7xl"
              >
                GPU cloud, AI compute, and VFX rendering in one control plane.
              </motion.h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                AIMLVFXInfra combines cloud-native orchestration, training dashboards, cluster health, and billing governance into a premium enterprise platform inspired by modern GPU infrastructure leaders.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/dashboard" className={primaryButtonClass}>
                  Open dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link href="/pricing" className={secondaryButtonClass}>
                  View pricing
                </Link>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat) => (
                  <Card key={stat.label} className="border-slate-200/80 bg-white/85 p-4">
                    <div className="text-2xl font-semibold text-slate-950">{stat.value}</div>
                    <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
                  </Card>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {enterpriseSignals.map((signal) => (
                  <span
                    key={signal}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    {signal}
                  </span>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="relative"
            >
              <Card className="relative overflow-hidden border-white/70 bg-white/80 p-6 shadow-[0_40px_120px_rgba(37,99,235,0.16)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-400" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="bg-slate-950 p-4 text-white">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                      GPU Cluster
                      <Gauge className="h-4 w-4 text-cyan-300" />
                    </div>
                    <div className="mt-4 text-3xl font-semibold">96%</div>
                    <div className="mt-2 text-sm text-slate-300">Cluster goodput across 18 active pools</div>
                  </Card>
                  <Card className="bg-blue-50 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-blue-700">Inference</div>
                    <div className="mt-4 text-3xl font-semibold text-slate-950">10x</div>
                    <div className="mt-2 text-sm text-slate-600">Faster model serving ramp-up on burst workloads</div>
                  </Card>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                  <Card className="bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <ServerCog className="h-4 w-4 text-blue-600" />
                      Infrastructure utilization
                    </div>
                    <div className="mt-4 h-56 rounded-2xl bg-white p-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartSeries}>
                          <defs>
                            <linearGradient id="utilizationFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={chartColors.utilization} stopOpacity={0.28} />
                              <stop offset="95%" stopColor={chartColors.utilization} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                          <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                          <Tooltip />
                          <Area type="monotone" dataKey="utilization" stroke={chartColors.utilization} fill="url(#utilizationFill)" strokeWidth={3} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                  <div className="grid gap-4">
                    <Card className="bg-white p-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Workflow className="h-4 w-4 text-cyan-600" />
                        Deployment pipeline
                      </div>
                      <div className="mt-4 space-y-3">
                        {workflowSteps.map((step, index) => (
                          <div key={step} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                              {index + 1}
                            </span>
                            <span className="text-sm text-slate-700">{step}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                    <Card className="bg-blue-600 p-4 text-white">
                      <div className="text-sm font-medium text-blue-100">Monthly cluster spend</div>
                      <div className="mt-2 text-3xl font-semibold">$78.4k</div>
                      <div className="mt-1 text-sm text-blue-100">Automated chargeback and team allocation enabled.</div>
                    </Card>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Platform"
          title="Enterprise cloud primitives designed for AI-first infrastructure teams."
          description="Every surface is tuned for compute planners, platform engineers, production ML teams, and VFX operators who need a single source of truth."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {platformHighlights.map((item, index) => (
            <Card key={item.title} className="group p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                {index === 0 ? (
                  <Cpu className="h-5 w-5" />
                ) : index === 1 ? (
                  <Sparkles className="h-5 w-5" />
                ) : index === 2 ? (
                  <ShieldCheck className="h-5 w-5" />
                ) : (
                  <Database className="h-5 w-5" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="solutions" className="border-y border-slate-200 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Solutions"
            title="GPU, ML, Kubernetes, and VFX workflows built to operate as one system."
            description="Reusable platform capabilities are mapped to real-world infrastructure flows instead of generic SaaS abstractions."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceRows.map((row) => (
              <Card key={row.title} className="p-6">
                <div className="flex items-center gap-3 text-blue-700">
                  <Lock className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-[0.18em]">{row.title}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{row.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="analytics" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <Card className="p-6 lg:p-8">
            <SectionHeading
              eyebrow="Infrastructure analytics"
              title="Monitor every GPU, queue, and deployment with enterprise-grade visibility."
              description="Cluster utilization, cost burn, and reliability signals are surfaced in one place for operators and finance teams."
            />
            <div className="mt-6 h-72 rounded-3xl bg-slate-50 p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartSeries}>
                  <defs>
                    <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColors.revenue} stopOpacity={0.32} />
                      <stop offset="95%" stopColor={chartColors.revenue} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
                  <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke={chartColors.revenue} fill="url(#revenueFill)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <div className="grid gap-6">
            <Card className="p-6">
              <CardTitle>Compute visibility</CardTitle>
              <CardDescription className="mt-2">
                GPU utilization, CPU load, memory pressure, and queue latency with alerting support.
              </CardDescription>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  ["GPU utilization", "82%"],
                  ["Queue depth", "19"],
                  ["Memory pressure", "61%"],
                  ["Uptime", "99.99%"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-950">{value}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <CardTitle>Role-based governance</CardTitle>
              <CardDescription className="mt-2">
                Admin and user experiences are segmented with route protection, JWT sessions, and audit logs.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Transparent plans for teams scaling AI infrastructure."
            description="Stripe-ready subscription billing with upgrade paths, billing portal support, and invoice history."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden p-6 ${plan.featured ? "border-blue-300 shadow-[0_30px_80px_rgba(37,99,235,0.14)]" : ""}`}
              >
                {plan.featured ? <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" /> : null}
                <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${plan.accent}`} />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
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
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Built for infrastructure teams that need clarity, control, and scale."
          description="The platform is designed to read like an executive dashboard and operate like an engineering console."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="p-6">
              <div className="text-lg leading-8 text-slate-700">“{testimonial.quote}”</div>
              <div className="mt-6 text-sm font-semibold text-slate-950">{testimonial.author}</div>
              <div className="text-sm text-slate-500">
                {testimonial.role}, {testimonial.company}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/90 py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Practical answers for teams evaluating AI infrastructure."
            description="Common questions about auth, billing, deployment, and platform control."
          />
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.question} className="p-6">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <div className="text-2xl font-semibold text-slate-950">AIMLVFXInfra</div>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Production-ready AI cloud infrastructure for GPU workloads, orchestration, observability, subscriptions, and team governance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm text-slate-600">
            <div>
              <div className="font-semibold text-slate-950">Platform</div>
              <div className="mt-3 space-y-2">
                <div>GPU Cloud</div>
                <div>AI Compute</div>
                <div>Kubernetes</div>
                <div>Observability</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-950">Company</div>
              <div className="mt-3 space-y-2">
                <div>
                  <Link href="/login">Login</Link>
                </div>
                <div>
                  <Link href="/signup">Signup</Link>
                </div>
                <div>
                  <Link href="/pricing">Pricing</Link>
                </div>
                <div>
                  <Link href="/dashboard">Dashboard</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">{eyebrow}</div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-600">{description}</p>
    </div>
  );
}