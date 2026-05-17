import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const deployments = await prisma.kubernetesDeployment.findMany({
    where: session.user.role === "ADMIN" ? undefined : { userId: session.user.id },
    include: { cluster: true, user: true },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ deployments });
}