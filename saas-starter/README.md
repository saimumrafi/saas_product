# SaaS Starter (Next.js 14 + Prisma + NextAuth + Postgres)



## Highlights
- **Multi-tenant** via `Organization` model; all data scoped by `orgId`.
- **Auth**: NextAuth (credentials + Google optional) with Prisma adapter.
- **DB**: PostgreSQL + Prisma, seed script creates `acme` org and admin user.
- **Billing**: Stripe endpoints (stubs) so you can plug real price IDs.
- **API**: RESTful endpoints for Projects (CRUD) scoped to tenant.
- **UI**: Tailwind, simple dashboard with create/delete projects.
- **Infra**: Dockerfile + docker-compose, GitHub Actions CI.
- **Security**: JWT sessions; per-tenant checks in every API route.

## Local Setup

```bash
git clone <your-repo-url>
cd saas-starter
cp .env.example .env
# (optional) run Postgres via Docker
docker compose up -d db
# install deps
npm i
# generate prisma
npm run prisma:generate
# run migrations + seed
npm run prisma:migrate
npm run seed
# start dev
npm run dev
```






## Production (Docker)
```bash
docker compose up --build
```

## Stripe
- Put your `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` in `.env`.
- Replace `price_XXXX` in `src/app/api/billing/create-checkout-session/route.ts` with your Price ID.

## Multi-Tenancy
- `Organization` has `subdomain`. Middleware puts `x-tenant` header; you can enforce subdomain routing or read org from session.
- All API routes filter by `orgId` from the session.

