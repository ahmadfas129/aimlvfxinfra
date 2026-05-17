import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resources = await prisma.cloudResource.findMany({
    where: session.user.role === "ADMIN" ? undefined : { userId: session.user.id },
    include: { cluster: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ resources });
}