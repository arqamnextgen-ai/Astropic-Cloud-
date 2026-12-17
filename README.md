# ASTROPIC CLOUD

> **Enterprise AI Infrastructure, ModelOps, GPU Compute Orchestration, and Developer Platform**

Astropic Cloud is an independent, production-oriented cloud platform built for AI teams, frontier researchers, and enterprises. It provides high-throughput inference serving, deterministic ModelOps, distributed fine-tuning, hardware orchestration, and transparent usage ledger accounting.

---

## 🏛️ Design Language & Aesthetic Foundations

Astropic Cloud implements an editorial luxury, enterprise-grade design system:

* **Canvas:** Soft warm ivory / alabaster (`#fbfbf9`)
* **Typography:** Oxford midnight navy (`#0f172a`) with Bodoni Moda headlines and Tenor Sans body
* **Hairlines:** Silk neutral borders (`rgba(15, 23, 42, 0.07)`)
* **Prestige Accents:** Harvard crimson (`#8b0000`, hover `#700000`)
* **Developer Elements:** Refined quantum azure (`#0284c7`) dedicated to code snippets, API keys, and endpoint tags
* **Header & Navigation:**
  * Vertically aligned Astropic Cloud gradient monogram & wordmark
  * Baseline-aligned desktop navigation links with zero erratic wrapping
  * Standardized uniform 36px height action buttons
  * Sticky blur glassmorphism (`rgba(251, 251, 249, 0.94)`)
  * Full-width mobile slide-down drawer menu (`<1024px` and `<480px`)

---

## 🛠️ Tech Stack

* **Framework:** Next.js 16 (`^16.4.1`) with App Router
* **UI Library:** React 19 (`^19.0.0`) & Lucide React (`^0.475.0`)
* **Language:** TypeScript (`^5.7.3`)
* **Styling:** Tailwind CSS (`^3.4.17`) & PostCSS
* **Testing:** Node.js built-in test runner (`node:test`) via `tsx`

---

## ⚙️ Architecture & Core Components

```text
ASTROPIC CLOUD
├── 1. Cloud Control Plane (RBAC, Multi-Tenant Workspaces, Audit Trail)
├── 2. ModelOps Registry (Immutable Versions, SHA-256 Checksums, Model Cards)
├── 3. Inference Serving Engine (10-Step Guided Deployment, Local Runtime, Token Metering)
├── 4. Compute Orchestration Layer (Local Sandbox, AWS, GCP, Azure Adapters)
├── 5. Job Execution Engine (QUEUED, PROVISIONING, RUNNING, SUCCEEDED, FAILED, CANCELLED)
├── 6. Dataset & Artifact Storage (Lineage, Checksums, Non-Custodial Data Policy)
├── 7. Observability & Logs (Trace Streams, Percentiles, Secret Redaction)
├── 8. Usage Ledger & Cost Guard (Integer Minor Currency Units, Hard Spending Limits)
└── 9. Sovereign Ecosystem Adapters (AURIX Agents, AI Studio, API Gateway, Research Lab)
```

---

## 📁 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── api/v1/                 # REST API endpoints (auth, models, deployments, inference, etc.)
│   │   ├── console/                # Authenticated Developer Console routes
│   │   │   ├── api-keys/           # Scoped API key management & one-time reveal
│   │   │   ├── billing/            # Usage ledger & spending limits
│   │   │   ├── compute/            # Local & cloud compute provider status
│   │   │   ├── datasets/           # Dataset registry & checksum verification
│   │   │   ├── deployments/        # Guided deployment & lifecycle controls
│   │   │   ├── experiments/        # Hyperparameter & evaluation tracking
│   │   │   ├── integrations/       # Ecosystem service adapters
│   │   │   ├── logs/               # Audit & observability log stream
│   │   │   ├── models/             # ModelOps registry & model cards
│   │   │   ├── overview/           # Console dashboard overview
│   │   │   ├── playground/         # Interactive inference playground
│   │   │   ├── projects/           # Multi-project workspace management
│   │   │   ├── settings/           # Organization & workspace settings
│   │   │   └── training/           # Distributed fine-tuning jobs
│   │   ├── docs/                   # Platform documentation page
│   │   ├── pricing/                # Compute & inference pricing page
│   │   ├── globals.css             # Global theme tokens & utility styles
│   │   ├── layout.tsx              # Root layout & metadata
│   │   └── page.tsx                # Public landing page
│   ├── components/                 # Shared UI components (Header, Footer)
│   └── lib/
│       ├── providers/              # Local runtime & external cloud provider adapters
│       ├── auth.ts                 # HMAC session signing & RBAC hierarchy
│       ├── crypto.ts               # Password hashing, API key generation, SHA-256 checksums
│       ├── db.ts                   # JSON-backed persistence & initial seed state
│       └── types.ts                # Core platform TypeScript interfaces
├── tests/
│   └── platform.test.mjs           # Automated unit & integration tests (16 test cases)
├── data/
│   └── db.json                     # Local development seed/state database
├── .env.example                    # Environment variable template (copy to .env.local)
├── .gitignore                      # Excludes .env files, node_modules, and build artifacts
├── next.config.mjs                 # Next.js configuration
├── tailwind.config.ts              # Custom design tokens (canvas, navy, crimson, azure)
└── package.json                    # Scripts and dependencies
```

---

## 🔌 API Endpoints (`/api/v1`)

| Endpoint | Purpose |
| :--- | :--- |
| `/api/v1/health` | Runtime health check & honest cloud provider credential status |
| `/api/v1/auth/login`, `/logout`, `/me` | Session authentication & current user profile |
| `/api/v1/projects` | Workspace project listing & creation |
| `/api/v1/models` | ModelOps registry & version metadata |
| `/api/v1/deployments` & `/deployments/[id]` | Deployment provisioning, start/stop, and status |
| `/api/v1/inference/[id]` | Authenticated model inference with token metering & quota enforcement |
| `/api/v1/training-jobs` | Distributed training job orchestration & logs |
| `/api/v1/datasets` | Dataset registration & SHA-256 lineage tracking |
| `/api/v1/experiments` | Experiment metrics & hyperparameter logs |
| `/api/v1/api-keys` | Scoped `ast_live_` key creation & revocation |
| `/api/v1/usage` | Integer-cent usage ledger & budget tracking |
| `/api/v1/audit-logs` | Organization audit event stream |
| `/api/v1/integrations` | Sovereign ecosystem integration configuration |

---

## 🚀 Quickstart & Local Setup

### 1. Requirements
* Node.js v18.0.0 or higher
* npm v9.0.0 or higher

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the provided template into `.env.local` (never commit `.env` or `.env.local` files):
```bash
cp .env.example .env.local
```
Key variables in `.env.example`:
* `PORT`, `NODE_ENV`, `APP_URL` — Server and application URL settings
* `AUTH_SECRET`, `SESSION_EXPIRY_SECONDS` — HMAC session token signing secret and TTL
* `STORAGE_DRIVER`, `LOCAL_STORAGE_DIR` — Local artifact storage configuration
* `AWS_*`, `GCP_*`, `AZURE_*` — Optional external cloud compute credentials
* `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` — Optional payment gateway credentials
* `LOCAL_RUNTIME_ENABLED`, `LOCAL_INFERENCE_MOCK_LATENCY_MS` — Local inference runtime controls

### 4. Run Automated Test Suite
```bash
npm test
```
All 16 automated tests verify crypto security, session signing, RBAC hierarchy, provider adapters, local inference execution, and integer financial arithmetic.

### 5. Lint & Build Production Bundle
```bash
npm run lint
npm run build
```

### 6. Launch Local Platform
```bash
npm start
# Alternatively for live development mode:
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) for the public website and [http://localhost:3000/console/overview](http://localhost:3000/console/overview) for the developer console.

---

## 🔒 Security & Tenant Isolation

1. **Server-Side Authorization:** Every sensitive action is validated against user roles (`Owner`, `Administrator`, `Developer`, `Researcher`, `Billing Manager`, `Read-only Viewer`).
2. **Tenant Isolation:** Queries, model deployments, and datasets are strictly scoped to the user's organization (`organizationId`). Cross-tenant access is rejected with `403 Forbidden`.
3. **One-Time Secret Reveal:** API keys are prefixed with `ast_live_`, generated with 24 random bytes (48 hex chars), revealed only once upon creation, and stored strictly as SHA-256 hashes.
4. **Integer Financial Arithmetic:** All financial transactions, spending caps, and token costs are calculated and stored in integer minor currency units (cents) to avoid floating-point errors.
5. **Honest Infrastructure Telemetry:** Never fabricates imaginary GPU metrics. Provider adapters report honest setup states (`credentials_missing`) when external cloud credentials are not supplied.

---

## 📊 Feature Status Matrix

| Component | Status | Description |
| :--- | :--- | :--- |
| **Editorial Public Website** | ✅ Implemented & Tested | Hero with burgundy-to-azure diffusion, baseline navigation, live playground |
| **Cloud Console Dashboard** | ✅ Implemented & Tested | Real-time deployment cards, audit timeline, provider statuses |
| **ModelOps Registry** | ✅ Implemented & Tested | SHA-256 checksums, model cards, honest self-training flags |
| **10-Step Guided Deployment** | ✅ Implemented & Tested | Full wizard, scaling policies, stop/start/deprovision lifecycle |
| **Inference Serving API** | ✅ Implemented & Tested | Token metering, p95 latency, streaming/completion endpoints |
| **Training Jobs Engine** | ✅ Implemented & Tested | PyTorch DDP/DeepSpeed configuration, logs, timeout guards |
| **Datasets & Storage** | ✅ Implemented & Tested | Format validation, checksums, non-custodial privacy policies |
| **Usage & Cost Ledger** | ✅ Implemented & Tested | Integer cents accounting, configurable spending limits |
| **API Keys Management** | ✅ Implemented & Tested | Scoped keys, SHA-256 hashing, one-time secret reveal |
| **Observability & Logs** | ✅ Implemented & Tested | Filterable audit stream with automatic secret redaction |
| **Local Runtime Engine** | ✅ Implemented & Tested | Local sandbox for text generation and 1536-dim embeddings |
| **AWS / GCP / Azure Adapters** | ⚠️ Credentials Missing | Honest setup state displayed; active once env keys configured |
| **Stripe Payment Gateway** | ⚠️ Credentials Missing | Non-custodial guard; activated once verified keys configured |

---

## 📜 License
© 2026 ASTROPIC INC. All rights reserved. Sovereign Cloud Infrastructure.
