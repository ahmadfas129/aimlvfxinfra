# AIMLVFXInfra

Enterprise AI cloud infrastructure and GPU computing platform inspired by modern GPU cloud operations.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM + SQLite
- NextAuth credentials auth
- Stripe subscriptions
- Framer Motion
- Recharts
- React Hook Form + Zod

## Setup

```bash
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Environment

Copy `.env.example` to `.env` and set the Stripe, Auth, and SMTP variables.

Seeded admin credentials:

- Email: `admin@aimlvfxinfra.com`
- Password: `@Abc123456`

## Stripe

- Checkout sessions: `/api/stripe/checkout`
- Billing portal: `/api/stripe/portal`
- Webhook endpoint: `/api/stripe/webhook`
- Success page: `/billing/success`
- Cancel page: `/billing/cancel`

## Deployment

### Vercel

1. Set the environment variables in the Vercel project settings.
2. Deploy the repository.

### Docker

```bash
docker compose up --build
```

### Ubuntu VPS with PM2

```bash
npm install -g pm2
npm run build
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## Notes

- SQLite is configured for local and lightweight production deployments.
- Prisma seed populates the admin account, plans, clusters, jobs, metrics, and notifications.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
