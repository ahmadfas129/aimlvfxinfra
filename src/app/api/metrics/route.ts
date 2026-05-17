import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const metrics = await prisma.infrastructureMetric.findMany({
    orderBy: { recordedAt: "desc" },
    take: 48,
  });

  return NextResponse.json({
    metrics,
    summary: {
      gpuUtilization: 82,
      cpuUtilization: 61,
      memoryUsage: 58,
      clusterHealth: 98,
    },
  });
}