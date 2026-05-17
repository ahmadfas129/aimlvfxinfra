const { PrismaClient, Role, SubscriptionStatus, ClusterStatus, InstanceStatus, JobStatus, DeploymentStatus, ResourceType, NotificationSeverity, NotificationStatus, AuditAction, MetricKind, RenderingStatus } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("@Abc123456", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@aimlvfxinfra.com" },
    update: {
      password: hashedPassword,
      name: "AIMLVFXInfra Admin",
      role: Role.ADMIN,
      company: "AIMLVFXInfra",
      emailVerified: new Date(),
    },
    create: {
      email: "admin@aimlvfxinfra.com",
      password: hashedPassword,
      name: "AIMLVFXInfra Admin",
      role: Role.ADMIN,
      company: "AIMLVFXInfra",
      emailVerified: new Date(),
    },
  });

  await prisma.renderingTask.deleteMany({});
  await prisma.infrastructureMetric.deleteMany({});
  await prisma.auditLog.deleteMany({});
  await prisma.notification.deleteMany({});
  await prisma.cloudResource.deleteMany({});
  await prisma.kubernetesDeployment.deleteMany({});
  await prisma.aIJob.deleteMany({});
  await prisma.computeInstance.deleteMany({});
  await prisma.payment.deleteMany({});
  await prisma.subscription.deleteMany({});

  const starter = await prisma.pricingPlan.upsert({
    where: { key: "starter" },
    update: {},
    create: {
      key: "starter",
      name: "Starter",
      description: "Basic GPU compute for early AI and rendering workloads.",
      priceCents: 4900,
      interval: "month",
      features: ["1 GPU instance", "Basic monitoring", "Email support", "Team seats: 1"],
      isFeatured: false,
    },
  });

  const professional = await prisma.pricingPlan.upsert({
    where: { key: "professional" },
    update: {},
    create: {
      key: "professional",
      name: "Professional",
      description: "Advanced AI infrastructure for growing teams and production deployments.",
      priceCents: 19900,
      interval: "month",
      features: ["5 GPU instances", "Kubernetes support", "Team collaboration", "API access"],
      isFeatured: true,
    },
  });

  const enterprise = await prisma.pricingPlan.upsert({
    where: { key: "enterprise" },
    update: {},
    create: {
      key: "enterprise",
      name: "Enterprise",
      description: "Unlimited scaling with dedicated GPU clusters and custom integrations.",
      priceCents: 59900,
      interval: "month",
      features: ["Dedicated clusters", "Priority infrastructure", "VFX rendering support", "Custom integrations"],
      isFeatured: false,
    },
  });

  const cluster = await prisma.gPUCluster.upsert({
    where: { id: "default-core-cluster" },
    update: {},
    create: {
      id: "default-core-cluster",
      name: "Core Production Cluster",
      region: "us-east-1",
      status: ClusterStatus.RUNNING,
      gpuType: "NVIDIA H100",
      nodeCount: 18,
      utilization: 0.82,
      cpuUsage: 0.61,
      memoryUsage: 0.58,
      healthScore: 98,
      desiredCapacity: 20,
      currentCapacity: 18,
      kubernetesVersion: "1.31",
      lastHeartbeat: new Date(),
      description: "Primary AI and VFX cluster",
      createdById: admin.id,
    },
  });

  const subscription = await prisma.subscription.upsert({
    where: { stripeSubscriptionId: "sub_seed_professional" },
    update: {},
    create: {
      userId: admin.id,
      pricingPlanId: professional.id,
      status: SubscriptionStatus.ACTIVE,
      stripeCustomerId: "cus_seed_admin",
      stripeSubscriptionId: "sub_seed_professional",
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
    },
  });

  await prisma.payment.upsert({
    where: { stripePaymentIntentId: "pi_seed_001" },
    update: {},
    create: {
      userId: admin.id,
      subscriptionId: subscription.id,
      stripePaymentIntentId: "pi_seed_001",
      amountCents: 19900,
      currency: "usd",
      status: "SUCCEEDED",
      description: "Professional plan monthly subscription",
      paidAt: new Date(),
    },
  });

  await prisma.computeInstance.createMany({
    data: [
      {
        clusterId: cluster.id,
        userId: admin.id,
        name: "Training node-01",
        instanceType: "gpu-h100",
        status: InstanceStatus.RUNNING,
        gpuCount: 8,
        cpuCores: 64,
        memoryGb: 512,
        storageGb: 2000,
        image: "nvidia/cuda:12.6-runtime",
        endpoint: "10.0.0.21",
        launchedAt: new Date(),
      },
      {
        clusterId: cluster.id,
        userId: admin.id,
        name: "Render node-02",
        instanceType: "gpu-l40s",
        status: InstanceStatus.RUNNING,
        gpuCount: 4,
        cpuCores: 32,
        memoryGb: 256,
        storageGb: 1000,
        image: "ubuntu:24.04",
        endpoint: "10.0.0.22",
        launchedAt: new Date(),
      },
    ],
  });

  await prisma.aIJob.createMany({
    data: [
      {
        clusterId: cluster.id,
        userId: admin.id,
        name: "LLM training batch",
        modelName: "Mistral-8x7B",
        status: JobStatus.RUNNING,
        priority: 1,
        progress: 67,
        runtimeSeconds: 9200,
        gpuHours: 124.2,
        costCents: 28400,
        startedAt: new Date(),
      },
      {
        clusterId: cluster.id,
        userId: admin.id,
        name: "Inference benchmark",
        modelName: "Kimi K2.6",
        status: JobStatus.QUEUED,
        priority: 2,
        progress: 0,
        runtimeSeconds: 0,
        gpuHours: 0,
        costCents: 0,
      },
    ],
  });

  await prisma.kubernetesDeployment.createMany({
    data: [
      {
        clusterId: cluster.id,
        userId: admin.id,
        namespace: "production",
        name: "ai-api",
        status: DeploymentStatus.RUNNING,
        replicas: 6,
        readyReplicas: 6,
        image: "ghcr.io/aimlvfxinfra/ai-api:latest",
        version: "v1.2.4",
        cpuLimit: "8",
        memoryLimit: "32Gi",
        cpuRequest: "4",
        memoryRequest: "16Gi",
      },
      {
        clusterId: cluster.id,
        userId: admin.id,
        namespace: "rendering",
        name: "render-farm",
        status: DeploymentStatus.RUNNING,
        replicas: 12,
        readyReplicas: 11,
        image: "ghcr.io/aimlvfxinfra/render-farm:latest",
        version: "v0.9.8",
        cpuLimit: "16",
        memoryLimit: "64Gi",
        cpuRequest: "8",
        memoryRequest: "32Gi",
      },
    ],
  });

  await prisma.cloudResource.createMany({
    data: [
      {
        userId: admin.id,
        clusterId: cluster.id,
        type: ResourceType.GPU,
        name: "Reserved H100 pool",
        amount: 18,
        unit: "GPUs",
        costCents: 52000,
        allocatedTo: "Platform",
        tags: { zone: "us-east-1", tier: "critical" },
      },
      {
        userId: admin.id,
        clusterId: cluster.id,
        type: ResourceType.STORAGE,
        name: "Training datasets",
        amount: 240,
        unit: "TB",
        costCents: 14000,
        allocatedTo: "ML",
        tags: { encrypted: true },
      },
    ],
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: admin.id,
        title: "Cluster healthy",
        message: "All GPU pools are stable and ready for scale-out.",
        severity: NotificationSeverity.SUCCESS,
        status: NotificationStatus.UNREAD,
      },
      {
        userId: admin.id,
        title: "New invoice generated",
        message: "Professional plan invoice is available in the billing portal.",
        severity: NotificationSeverity.INFO,
        status: NotificationStatus.UNREAD,
      },
    ],
  });

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: AuditAction.LOGIN,
      entityType: "User",
      entityId: admin.id,
      metadata: { seed: true },
      ipAddress: "127.0.0.1",
    },
  });

  await prisma.infrastructureMetric.createMany({
    data: [
      { clusterId: cluster.id, kind: MetricKind.GPU_UTILIZATION, value: 82, unit: "%", source: "seed" },
      { clusterId: cluster.id, kind: MetricKind.CPU_UTILIZATION, value: 61, unit: "%", source: "seed" },
      { clusterId: cluster.id, kind: MetricKind.MEMORY_USAGE, value: 58, unit: "%", source: "seed" },
      { clusterId: cluster.id, kind: MetricKind.CLUSTER_HEALTH, value: 98, unit: "score", source: "seed" },
    ],
  });

  await prisma.renderingTask.createMany({
    data: [
      {
        clusterId: cluster.id,
        userId: admin.id,
        title: "Scene A120 render",
        status: RenderingStatus.RENDERING,
        framesTotal: 480,
        framesDone: 312,
        renderMinutes: 98,
        priority: 1,
      },
      {
        clusterId: cluster.id,
        userId: admin.id,
        title: "Product preview sequence",
        status: RenderingStatus.QUEUED,
        framesTotal: 240,
        framesDone: 0,
        renderMinutes: 0,
        priority: 2,
      },
    ],
  });

  console.log(`Seeded admin, plans, cluster, and platform telemetry for ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });