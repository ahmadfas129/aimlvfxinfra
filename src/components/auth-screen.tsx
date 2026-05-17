"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema, loginSchema, resetPasswordSchema, signupSchema } from "@/lib/validators";

type AuthMode = "login" | "signup" | "forgot" | "reset";

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const token = searchParams.get("token") ?? "";

  const heading = useMemo(() => {
    switch (mode) {
      case "signup":
        return {
          title: "Create your AIMLVFXInfra account",
          description: "Start with secure access to GPU infrastructure, dashboards, and Stripe billing.",
        };
      case "forgot":
        return {
          title: "Reset your password",
          description: "We’ll generate a reset token and email instructions to your inbox.",
        };
      case "reset":
        return {
          title: "Set a new password",
          description: "Choose a new password for the verification token in your reset link.",
        };
      default:
        return {
          title: "Sign in to your platform",
          description: "Access compute dashboards, billing, orchestration, and admin controls.",
        };
    }
  }, [mode]);

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden bg-slate-950 px-10 py-12 text-white lg:flex lg:flex-col">
        <div className="absolute inset-0 hero-glow opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_18%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.35),transparent_18%)]" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/80">
              <ShieldCheck className="h-4 w-4" />
              Enterprise access control
            </div>
            <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-tight tracking-tight">
              Secure access for AI infrastructure teams.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              Role-based sessions, audit trails, protected routes, and billing-aware workspace access.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["GPU compute", "Provision and manage clusters"],
              ["AI jobs", "Track training and inference runs"],
              ["Billing", "Stripe subscriptions and invoices"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-xl">
                <div className="text-sm font-semibold">{title}</div>
                <div className="mt-2 text-sm leading-6 text-white/70">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <Card className="w-full max-w-xl border-slate-200 bg-white/92 p-2 shadow-[0_30px_100px_rgba(15,23,42,0.10)]">
          <CardHeader className="p-8 pb-0">
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
              AIMLVFXInfra
            </div>
            <CardTitle className="mt-4 text-3xl">{heading.title}</CardTitle>
            <CardDescription className="mt-3 text-base leading-7">{heading.description}</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            {mode === "login" ? <LoginForm loading={loading} setLoading={setLoading} /> : null}
            {mode === "signup" ? <SignupForm loading={loading} setLoading={setLoading} /> : null}
            {mode === "forgot" ? <ForgotForm loading={loading} setLoading={setLoading} /> : null}
            {mode === "reset" ? <ResetForm token={token} loading={loading} setLoading={setLoading} /> : null}
          </CardContent>
          <CardFooter className="px-8 pb-8">
            {mode === "login" ? (
              <AuthLinks
                primary={{ label: "Create an account", href: "/signup" }}
                secondary={{ label: "Forgot password?", href: "/forgot-password" }}
              />
            ) : null}
            {mode === "signup" ? (
              <AuthLinks
                primary={{ label: "Already have an account?", href: "/login" }}
                secondary={{ label: "Forgot password?", href: "/forgot-password" }}
              />
            ) : null}
            {mode === "forgot" ? (
              <AuthLinks
                primary={{ label: "Back to login", href: "/login" }}
                secondary={{ label: "Create account", href: "/signup" }}
              />
            ) : null}
            {mode === "reset" ? (
              <AuthLinks
                primary={{ label: "Back to login", href: "/login" }}
                secondary={{ label: "Create account", href: "/signup" }}
              />
            ) : null}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

function LoginForm({
  loading,
  setLoading,
}: {
  loading: boolean;
  setLoading: (value: boolean) => void;
}) {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@aimlvfxinfra.com", password: "@Abc123456" },
  });

  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit(async (values) => {
        setLoading(true);
        const response = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });
        setLoading(false);

        if (response?.error) {
          toast.error(response.error);
          return;
        }

        toast.success("Logged in successfully");
        router.push("/dashboard");
        router.refresh();
      })}
    >
      <Field label="Email address" error={form.formState.errors.email?.message}>
        <Input type="email" placeholder="admin@aimlvfxinfra.com" {...form.register("email")} />
      </Field>
      <Field label="Password" error={form.formState.errors.password?.message}>
        <Input type="password" placeholder="••••••••" {...form.register("password")} />
      </Field>
      <ActionRow loading={loading} loadingLabel="Signing in..." submitLabel="Sign in" />
      <div className="rounded-2xl bg-blue-50 p-4 text-sm text-blue-900">
        Use the seeded admin credentials: admin@aimlvfxinfra.com / @Abc123456
      </div>
    </form>
  );
}

function SignupForm({
  loading,
  setLoading,
}: {
  loading: boolean;
  setLoading: (value: boolean) => void;
}) {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", company: "", password: "" },
  });

  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit(async (values) => {
        setLoading(true);
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = (await response.json()) as { message?: string; error?: string };
        setLoading(false);

        if (!response.ok) {
          toast.error(data.error ?? "Unable to create account");
          return;
        }

        toast.success(data.message ?? "Account created. Check your email to verify.");
        router.push("/login");
      })}
    >
      <Field label="Full name" error={form.formState.errors.name?.message}>
        <Input placeholder="Alex Morgan" {...form.register("name")} />
      </Field>
      <Field label="Company" error={form.formState.errors.company?.message}>
        <Input placeholder="AIML Studio" {...form.register("company")} />
      </Field>
      <Field label="Email address" error={form.formState.errors.email?.message}>
        <Input type="email" placeholder="name@company.com" {...form.register("email")} />
      </Field>
      <Field label="Password" error={form.formState.errors.password?.message}>
        <Input type="password" placeholder="Minimum 8 characters" {...form.register("password")} />
      </Field>
      <ActionRow loading={loading} loadingLabel="Creating account..." submitLabel="Create account" />
    </form>
  );
}

function ForgotForm({
  loading,
  setLoading,
}: {
  loading: boolean;
  setLoading: (value: boolean) => void;
}) {
  const form = useForm({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });

  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit(async (values) => {
        setLoading(true);
        const response = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = (await response.json()) as { message?: string; error?: string; resetUrl?: string };
        setLoading(false);

        if (!response.ok) {
          toast.error(data.error ?? "Unable to request reset link");
          return;
        }

        toast.success(data.message ?? "Password reset instructions sent.");
        if (data.resetUrl) {
          toast.info(`Reset link created: ${data.resetUrl}`);
        }
      })}
    >
      <Field label="Email address" error={form.formState.errors.email?.message}>
        <Input type="email" placeholder="name@company.com" {...form.register("email")} />
      </Field>
      <ActionRow loading={loading} loadingLabel="Sending link..." submitLabel="Send reset link" />
    </form>
  );
}

function ResetForm({
  token,
  loading,
  setLoading,
}: {
  token: string;
  loading: boolean;
  setLoading: (value: boolean) => void;
}) {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token, password: "" },
  });

  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit(async (values) => {
        setLoading(true);
        const response = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = (await response.json()) as { message?: string; error?: string };
        setLoading(false);

        if (!response.ok) {
          toast.error(data.error ?? "Unable to reset password");
          return;
        }

        toast.success(data.message ?? "Password updated");
        router.push("/login");
      })}
    >
      <Field label="Reset token" error={form.formState.errors.token?.message}>
        <Input placeholder="Reset token" {...form.register("token")} />
      </Field>
      <Field label="New password" error={form.formState.errors.password?.message}>
        <Input type="password" placeholder="Choose a new password" {...form.register("password")} />
      </Field>
      <ActionRow loading={loading} loadingLabel="Updating password..." submitLabel="Update password" />
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}

function ActionRow({
  submitLabel,
  loadingLabel,
  loading,
}: {
  submitLabel: string;
  loadingLabel: string;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button type="submit" className="w-full rounded-2xl">
        {loading ? loadingLabel : submitLabel}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-500">
        <Mail className="h-4 w-4 text-blue-600" />
        Secure email workflow
      </div>
    </div>
  );
}

function AuthLinks({
  primary,
  secondary,
}: {
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <div className="flex w-full flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
      <Link href={primary.href} className="font-medium text-blue-700 hover:text-blue-800">
        {primary.label}
      </Link>
      <Link href={secondary.href} className="font-medium text-slate-500 hover:text-slate-700">
        {secondary.label}
      </Link>
    </div>
  );
}