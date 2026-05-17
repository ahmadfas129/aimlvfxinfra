import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/db";
import { forgotPasswordSchema } from "@/lib/validators";
import { sendMail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

function clientKey(request: Request) {
  return request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const throttle = rateLimit(`forgot:${clientKey(request)}`, 5, 60_000);
  if (!throttle.allowed) {
    return NextResponse.json({ error: "Too many password reset attempts" }, { status: 429 });
  }

  const parsed = forgotPasswordSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return NextResponse.json({ message: "If the account exists, a reset link has been sent." });
  }

  const token = crypto.randomUUID();
  const expires = new Date(Date.now() + 1000 * 60 * 30);

  await prisma.passwordResetToken.create({
    data: { userId: user.id, token, expires },
  });

  const resetUrl = `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/reset-password?token=${token}`;

  await sendMail({
    to: email,
    subject: "Reset your AIMLVFXInfra password",
    text: `Reset your password: ${resetUrl}`,
    html: `<p>Reset your password:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  });

  return NextResponse.json({
    message: "Password reset instructions sent.",
    resetUrl: process.env.NODE_ENV !== "production" ? resetUrl : undefined,
  });
}