# Threadly

**Fashion e-commerce with an AI shopping assistant.** Myra, the assistant, searches the catalogue, recommends
products, checks your bag and tracks your orders by calling the store's own APIs.

[![Build](https://github.com/anujranadshala-dev/threadly/actions/workflows/build.yml/badge.svg)](https://github.com/anujranadshala-dev/threadly/actions/workflows/build.yml)
[![Test](https://github.com/anujranadshala-dev/threadly/actions/workflows/test.yml/badge.svg)](https://github.com/anujranadshala-dev/threadly/actions/workflows/test.yml)

**[Live demo](https://myntra-e-commerce-amber.vercel.app/)** · **[API docs](https://myntra-api-hk37.onrender.com/api/docs)** · **[API status](https://myntra-api-hk37.onrender.com/api/v1/health/ready)**

> The API runs on Render's free plan, which sleeps when idle. The **first** visit after a quiet spell can take
> 30–60 seconds; after that it is fast.

### Demo login

| Role    | Email                | Password      | What to try                                                                         |
| ------- | -------------------- | ------------- | ----------------------------------------------------------------------------------- |
| Shopper | `john@example.com`   | `password123` | Browse, search, wishlist, bag, checkout, order history, ask Myra                    |
| Seller  | `seller@example.com` | `seller1234`  | Seller dashboard: own sales, own products (price, sizes, stock) and own orders      |
| Admin   | on request           |               | Store-wide analytics, every product, orders and refunds, users (make seller, block) |

The admin password isn't published because the admin can manage every customer's orders.

Payments run in **Razorpay test mode**: nobody is charged. Use the test card `4100 2800 0000 1007`, any future
expiry, any CVV, OTP `1234`. Use `4100 2800 0008 0001` and choose **Failure** to see a declined payment.
**Cash on Delivery** always works.

---

## Screenshots

| Home and catalogue                       | Myra, the AI assistant                     |
| ---------------------------------------- | ------------------------------------------ |
| ![Home](docs/screenshots/home.png)       | ![Myra](docs/screenshots/assistant.png)    |
| **Product detail**                       | **Checkout**                               |
| ![Product](docs/screenshots/product.png) | ![Checkout](docs/screenshots/checkout.png) |
| **Admin analytics**                      | **Mobile**                                 |
| ![Analytics](docs/screenshots/admin.png) | ![Mobile](docs/screenshots/mobile.png)     |

## Features

### Myra, the AI shopping assistant

- **Tool calling over the real store APIs.** Gemini picks from eight tools: product search, product
  details, trending, bag, wishlist, orders, add-to-bag and store policies. Personal tools only see the signed-in shopper's
  data, and refuse guests. Adding to the bag needs the shopper to confirm.
- **Hybrid retrieval.** Atlas Vector Search (semantic: "something breezy for a beach wedding") and keyword
  search (exact brands, sizes and numbers) run side by side and are merged with Reciprocal Rank Fusion.
- **Streaming answers.** Replies stream word by word over Server-Sent Events, with product cards for the
  items Myra finds.
- **Guardrails and evals.** Refuses off-topic requests, prompt-extraction attempts and actions it can't
  perform. 18 live eval cases check tool choice and arguments against the real model.

### Checkout that can't oversell

- Stock is reserved inside a **MongoDB multi-document transaction** with conditional decrements. A test fires
  two concurrent purchases of the last unit and asserts exactly one succeeds.
- Prices are always recomputed on the server, so a tampered request can't change what the customer pays.
- **Idempotency keys** stop double-clicks from creating duplicate orders. Unpaid orders expire and release
  their stock.

### Payments: Razorpay with verified webhooks

- Razorpay order → **HMAC-SHA256-verified** payment signature → **signature-verified, idempotent webhook**,
  so a payment is recorded exactly once even if the browser closes mid-checkout.
- Admins can refund orders. Without Razorpay keys a built-in mock gateway is used for local development.

### Authentication and access control

- **JWT access tokens** kept in memory only (never in localStorage), plus an httpOnly **refresh cookie that
  rotates on every use**, with reuse detection: replaying an old refresh token revokes the whole session family.
- **Google sign-in**: the ID token is verified server-side, and account linking is safe against
  pre-account hijacking.
- **RBAC** with three roles: shopper, seller (sees only their own products, sales and orders) and admin.
  bcrypt passwords and rate-limited auth endpoints.

### Also

- **Search:** Atlas Search with typo tolerance, boosting, autocomplete and facets, falling back to native text
  search when Atlas Search isn't available.
- **Measured indexes:** compound (ESR order), partial, multikey, TTL and text indexes. A category listing went from
  **20,000 documents examined to 24** (`npm run db:explain`), and tests assert the query plans.
- **Analytics:** one `$facet` aggregation per dashboard for GMV, revenue, average order value, cancellation rate,
  daily buckets in IST, top products and low stock.
- **Accessibility:** WCAG 2.1 AA checked with axe in the E2E suite.

## Tech stack

| Layer    | Tech                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Redux Toolkit + RTK Query, React Router 7, Tailwind CSS 4, Recharts      |
| Backend  | Node 22, Express 5, TypeScript, Mongoose 9, Zod 4, Pino, @google/genai (Gemini)                      |
| Data     | MongoDB replica set (transactions), aggregation pipelines, Atlas Search, Atlas Vector Search         |
| Payments | Razorpay (test mode), HMAC-verified webhooks                                                         |
| Quality  | Vitest, Supertest, mongodb-memory-server, Playwright, axe-core, ESLint, Prettier, GitHub Actions     |
| Ops      | Docker (multi-stage, non-root), Render Blueprint, Vercel, health/readiness probes, graceful shutdown |

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    SPA["React 19 SPA<br/>RTK Query · React Router<br/>lazy admin + chat chunks"]
  end
  subgraph Vercel
    CDN["Static assets + CDN"]
    RELAY["Gemini relay<br/>(US function)"]
  end
  subgraph Render["Render (Node 22)"]
    API["Express 5 API<br/>Zod validation · JWT + RBAC<br/>OpenAPI docs"]
    AG["Myra agent loop<br/>tools · SSE streaming"]
    JOB["Order-expiry job"]
  end
  subgraph Atlas["MongoDB Atlas"]
    DB[("Collections<br/>transactions")]
    SEARCH["Atlas Search<br/>+ Vector Search"]
  end
  GEM["Google Gemini<br/>chat + embeddings"]
  RZP["Razorpay"]

  SPA -->|"/api/* same-origin rewrite"| CDN --> API
  API --> DB
  API --> SEARCH
  API --- AG
  AG -->|"tool calls"| API
  AG --> RELAY --> GEM
  API <-->|"orders · HMAC webhooks"| RZP
  JOB --> DB
```

The browser only talks to the Vercel domain. `/api/*` is proxied to Render, so auth cookies are first-party
and no CORS is needed. Gemini traffic goes through a small US-hosted Vercel function because Gemini doesn't
serve requests from the API's region. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Run it locally

Needs Node 22. No MongoDB install is required.

```bash
# 1. Database: a local MongoDB replica set (keep this terminal open)
cd backend && npm install && npm run db:dev

# 2. API → http://localhost:5000/api/docs
cp .env.example .env            # set JWT_ACCESS_SECRET; optionally GEMINI_API_KEY for Myra
npm run seed                    # demo users, 2,000 products, 90 days of orders
npm run embed                   # optional: embeddings for Myra's semantic search
npm run dev

# 3. Web → http://localhost:3000
cd ../frontend && npm install && npm run dev
```

With no Razorpay keys, checkout uses a built-in mock gateway. For the real Razorpay window, put `rzp_test_*`
keys in `backend/.env` (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) and restart.

The seeded catalogue uses made-up house brands and free Unsplash photos.

## Tests

| Suite                      | Count | Command                                | What it covers                                                                                                                                  |
| -------------------------- | ----- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| API integration            | 169   | `cd backend && npm test`               | Auth and refresh rotation, RBAC, checkout under concurrency, payment signatures, webhook idempotency, query plans, analytics, Myra's agent loop |
| Frontend unit              | 16    | `cd frontend && npm test`              | Token-refresh de-duplication, SSE parsing across chunk boundaries, cache resets on logout                                                       |
| End-to-end (Playwright)    | 21    | `cd frontend && npm run e2e`           | Browse, search, COD and online checkout, declined payment, seller and admin dashboards, profile, mobile layout, **axe accessibility**           |
| Assistant evals (live LLM) | 18    | `cd backend && npm run eval:assistant` | Tool choice and arguments on real Gemini, refusals (off-topic, prompt injection, secrets)                                                       |

API tests run against a real in-memory MongoDB replica set. The E2E suite starts its own database, API and web
server. CI runs lint, type checks, builds, a Docker build and all of the above except the live evals, which run
on demand.

## Repository layout

```
frontend/                React SPA             → frontend/README.md
  e2e/                   Playwright specs
backend/                 REST API (/api/v1)    → backend/README.md (design decisions, indexes, payments, AI)
docs/DEPLOYMENT.md       Atlas + Render + Vercel, step by step
render.yaml              Render Blueprint for the API
.github/workflows/       build.yml · test.yml · assistant-evals.yml
docker-compose.yml       MongoDB replica set + API
```

## Deploy

Web on Vercel, API on Render, data on MongoDB Atlas, all on free tiers. Both hosts redeploy on every push to
`main`. To deploy your own copy, follow **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** (about 45 minutes).
