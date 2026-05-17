import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { resourceUpdateSchema } from "@/lib/validators";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const clusters = await prisma.gPUCluster.findMany({
    where: session.user.role === "ADMIN" ? undefined : { createdById: session.user.id },
    include: { computeInstances: true, aiJobs: true, deployments: true, metrics: true },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ clusters });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = resourceUpdateSchema.safeParse(await request.json());
  if (!data.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const cluster = await prisma.gPUCluster.create({
    data: {
      name: `Cluster ${data.data.id}`,
      region: "us-east-1",
      status: "PROVISIONING",
      gpuType: "NVIDIA H100",
      nodeCount: 0,
      createdById: session.user.id,
    },
  });

  return NextResponse.json({ cluster });
}