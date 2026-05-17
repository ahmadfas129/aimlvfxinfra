import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const email = url.searchParams.get("email");

  if (!token || !email) {
    return NextResponse.redirect(new URL("/login?error=invalid-token", request.url));
  }

  const verification = await prisma.verificationToken.findFirst({
    where: { token, identifier: email.toLowerCase() },
  });

  if (!verification || verification.expires < new Date()) {
    return NextResponse.redirect(new URL("/login?error=expired-token", request.url));
  }

  await prisma.user.update({
    where: { email: email.toLowerCase() },
    data: { emailVerified: new Date() },
  });

  await prisma.verificationToken.deleteMany({
    where: { token, identifier: email.toLowerCase() },
  });

  return NextResponse.redirect(new URL("/login?verified=1", request.url));
}