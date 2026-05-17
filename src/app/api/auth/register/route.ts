import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import crypto from "crypto";
import { prisma } from "@/lib/db";
import { signupSchema } from "@/lib/validators";
import { sendMail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

function clientKey(request: Request) {
  return request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const throttle = rateLimit(`register:${clientKey(request)}`, 5, 60_000);
  if (!throttle.allowed) {
    return NextResponse.json({ error: "Too many signup attempts" }, { status: 429 });
  }

  const body = await request.json();
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid signup payload" }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    return NextResponse.json({ error: "Email already exists" }, { status: 409 });
  }

  const password = await hash(parsed.data.password, 12);
  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email,
      company: parsed.data.company,
      password,
      role: "USER",
    },
  });

  const token = crypto.randomUUID();
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24);

  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires,
    },
  });

  const verifyUrl = `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/api/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`;

  await sendMail({
    to: email,
    subject: "Verify your AIMLVFXInfra account",
    text: `Verify your account: ${verifyUrl}`,
    html: `<p>Verify your AIMLVFXInfra account:</p><p><a href="${verifyUrl}">${verifyUrl}</a></p>`,
  });

  return NextResponse.json({
    message: "Account created. Check your email for the verification link.",
    userId: user.id,
  });
}