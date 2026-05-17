import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { messageSchema } from "@/lib/validators";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const jobs = await prisma.aIJob.findMany({
    where: session.user.role === "ADMIN" ? undefined : { userId: session.user.id },
    include: { cluster: true, user: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = messageSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const cluster = await prisma.gPUCluster.findFirst();
  if (!cluster) {
    return NextResponse.json({ error: "No cluster available" }, { status: 400 });
  }

  const job = await prisma.aIJob.create({
    data: {
      clusterId: cluster.id,
      userId: session.user.id,
      name: parsed.data.title,
      modelName: parsed.data.body,
      status: "QUEUED",
      priority: 3,
    },
  });

  return NextResponse.json({ job });
}