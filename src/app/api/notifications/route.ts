import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const notifications = await prisma.notification.findMany({
    where: session.user.role === "ADMIN" ? undefined : { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ notifications });
}

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await request.json()) as { id?: string };

  if (!payload.id) {
    return NextResponse.json({ error: "Notification id is required" }, { status: 400 });
  }

  const notification = await prisma.notification.updateMany({
    where: { id: payload.id, userId: session.user.id },
    data: { status: "READ", readAt: new Date() },
  });

  return NextResponse.json({ notification });
}