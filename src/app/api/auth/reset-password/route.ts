import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/db";
import { resetPasswordSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";

function clientKey(request: Request) {
  return request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const throttle = rateLimit(`reset:${clientKey(request)}`, 5, 60_000);
  if (!throttle.allowed) {
    return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  }

  const parsed = resetPasswordSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid reset payload" }, { status: 400 });
  }

  const record = await prisma.passwordResetToken.findUnique({
    where: { token: parsed.data.token },
    include: { user: true },
  });

  if (!record || record.expires < new Date()) {
    return NextResponse.json({ error: "Reset token expired or invalid" }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: record.userId },
    data: { password: await hash(parsed.data.password, 12) },
  });

  await prisma.passwordResetToken.delete({ where: { id: record.id } });

  return NextResponse.json({ message: "Password updated successfully" });
}