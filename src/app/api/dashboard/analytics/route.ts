import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ownedFilter = session.user.role === "ADMIN" ? undefined : { userId: session.user.id };

  const [clusters, jobs, payments, metrics] = await Promise.all([
    prisma.gPUCluster.findMany({ where: ownedFilter ? { createdById: session.user.id } : undefined, orderBy: { updatedAt: "desc" } }),
    prisma.aIJob.findMany({ where: ownedFilter, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.payment.findMany({ where: ownedFilter, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.infrastructureMetric.findMany({ orderBy: { recordedAt: "desc" }, take: 24 }),
  ]);

  return NextResponse.json({ clusters, jobs, payments, metrics });
}