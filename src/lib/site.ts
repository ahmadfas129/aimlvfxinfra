export const heroStats = [
  { label: "GPU cluster uptime", value: "99.99%" },
  { label: "Inference speedup", value: "10x" },
  { label: "Cluster goodput", value: "96%" },
  { label: "Provision time", value: "30s" },
];

export const platformHighlights = [
  {
    title: "GPU Cloud Infrastructure",
    description:
      "Burst elastic NVIDIA-class capacity with policy-driven scheduling and regional failover.",
  },
  {
    title: "AI Compute Platform",
    description:
      "Train, serve, and evaluate models on a unified platform with cost, latency, and reliability controls.",
  },
  {
    title: "Kubernetes Orchestration",
    description:
      "Spin up managed clusters, deploy workloads, and observe the fleet from a single control plane.",
  },
  {
    title: "VFX Rendering Systems",
    description:
      "Accelerate rendering queues, preview jobs, and delivery pipelines for studios and production teams.",
  },
];

export const enterpriseSignals = [
  "Bare-metal GPU scheduling",
  "Multi-tenant isolation",
  "Real-time observability",
  "Cost governance",
  "API-first automation",
  "Secure role-based access",
];

export const serviceRows = [
  {
    title: "Compute",
    description: "Kubernetes-native GPU compute with autoscaling and job-aware placement.",
  },
  {
    title: "Storage",
    description: "High-throughput object and block storage tuned for AI training and asset pipelines.",
  },
  {
    title: "Networking",
    description: "Low-latency networking and traffic shaping for distributed training and render farms.",
  },
  {
    title: "Managed Services",
    description: "Platform health, upgrades, compliance, and operational support with SRE-grade visibility.",
  },
  {
    title: "Observability",
    description: "Metrics, traces, audits, and alerts for every cluster, job, and deployment.",
  },
  {
    title: "Platform API",
    description: "An automation surface for provisioning, billing, quotas, keys, and orchestration workflows.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 49,
    interval: "/ month",
    description: "Basic GPU compute for early AI and rendering workloads.",
    features: ["1 GPU instance", "Basic monitoring", "Email support", "Team seats: 1"],
    stripePriceId: "price_starter",
    accent: "from-blue-500/20 to-cyan-400/20",
  },
  {
    name: "Professional",
    price: 199,
    interval: "/ month",
    description: "Advanced AI infrastructure for growing teams and production deployments.",
    features: ["5 GPU instances", "Kubernetes support", "Team collaboration", "API access"],
    stripePriceId: "price_professional",
    accent: "from-blue-600/25 to-sky-400/20",
    featured: true,
  },
  {
    name: "Enterprise",
    price: 599,
    interval: "/ month",
    description: "Unlimited scaling with dedicated GPU clusters and custom integrations.",
    features: ["Dedicated clusters", "Priority infrastructure", "VFX rendering support", "Custom integrations"],
    stripePriceId: "price_enterprise",
    accent: "from-cyan-400/25 to-blue-500/20",
  },
];

export const testimonials = [
  {
    quote:
      "AIMLVFXInfra gives our ML and VFX teams one control plane for compute, observability, and billing.",
    author: "Leah Chen",
    role: "VP Platform Engineering",
    company: "Axiom Studios",
  },
  {
    quote:
      "The dashboards make GPU health, queue pressure, and cost allocation obvious within seconds.",
    author: "Marcus Reed",
    role: "Head of AI Infrastructure",
    company: "Northstar Labs",
  },
  {
    quote:
      "We moved from fragmented tooling to a single enterprise platform without losing any control.",
    author: "Sana Patel",
    role: "Director of Cloud Ops",
    company: "Orbit Dynamics",
  },
];

export const faqs = [
  {
    question: "Does the platform support both AI training and rendering?",
    answer:
      "Yes. The control plane covers AI training, inference, Kubernetes workloads, and VFX render orchestration from the same dashboard.",
  },
  {
    question: "Is Stripe billing included?",
    answer:
      "Yes. The platform includes checkout sessions, subscription management, billing portal access, webhook handling, and invoice tracking.",
  },
  {
    question: "Can I restrict access by role?",
    answer:
      "Yes. Users, admins, audit logs, and protected middleware are built in, with session-based JWT auth and RBAC.",
  },
  {
    question: "Can I deploy this on Vercel or Docker?",
    answer:
      "Yes. The project includes Vercel-ready Next.js app router code, a Dockerfile, docker-compose, nginx, and PM2 assets.",
  },
];

export const dashboardStats = [
  { label: "GPU utilization", value: "82%", change: "+12%" },
  { label: "Active jobs", value: "128", change: "+24" },
  { label: "Cluster health", value: "Healthy", change: "All zones" },
  { label: "Monthly revenue", value: "$78.4k", change: "+18%" },
];

export const adminStats = [
  { label: "Users", value: "2,418", delta: "+136" },
  { label: "Subscriptions", value: "612", delta: "+41" },
  { label: "Running clusters", value: "48", delta: "+6" },
  { label: "Audit events", value: "9.2k", delta: "+822" },
];

export const chartSeries = [
  { name: "Mon", utilization: 42, revenue: 15, cpu: 36, memory: 40 },
  { name: "Tue", utilization: 58, revenue: 18, cpu: 39, memory: 45 },
  { name: "Wed", utilization: 63, revenue: 24, cpu: 44, memory: 48 },
  { name: "Thu", utilization: 71, revenue: 30, cpu: 53, memory: 54 },
  { name: "Fri", utilization: 84, revenue: 38, cpu: 61, memory: 58 },
  { name: "Sat", utilization: 77, revenue: 34, cpu: 58, memory: 55 },
  { name: "Sun", utilization: 88, revenue: 41, cpu: 65, memory: 62 },
];

export const workflowSteps = [
  "Provision GPU cluster",
  "Attach storage and networks",
  "Deploy training or render workload",
  "Track metrics and billing in real time",
];