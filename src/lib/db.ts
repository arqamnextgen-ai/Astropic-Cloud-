import fs from "fs";
import path from "path";
import {
  User,
  Organization,
  OrganizationMember,
  Project,
  ProviderConnection,
  Model,
  Deployment,
  TrainingJob,
  Dataset,
  Experiment,
  ApiKeyRecord,
  UsageRecord,
  AuditEvent,
  EcosystemIntegrationConfig,
} from "./types";
import { hashPassword, hashApiKey } from "./crypto";

export interface DatabaseSchema {
  users: User[];
  organizations: Organization[];
  members: OrganizationMember[];
  projects: Project[];
  providers: ProviderConnection[];
  models: Model[];
  deployments: Deployment[];
  trainingJobs: TrainingJob[];
  datasets: Dataset[];
  experiments: Experiment[];
  apiKeys: ApiKeyRecord[];
  usageRecords: UsageRecord[];
  auditEvents: AuditEvent[];
  ecosystemIntegrations: EcosystemIntegrationConfig;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function getInitialData(): DatabaseSchema {
  const adminId = "usr_founder_01";
  const orgId = "org_astropic_research";
  const projId = "proj_core_foundation";

  return {
    users: [
      {
        id: adminId,
        email: "founder@astropic.cloud",
        fullName: "Dr. Elena Vance",
        passwordHash: hashPassword("AstropicCloud2026!"),
        avatarUrl: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    organizations: [
      {
        id: orgId,
        name: "Astropic Intelligence Lab",
        slug: "astropic-lab",
        ownerId: adminId,
        plan: "Scale Enterprise",
        spendingLimitMinorUnits: 250000, // $2,500.00
        currentMonthSpendMinorUnits: 14250, // $142.50
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    members: [
      {
        id: "mem_01",
        organizationId: orgId,
        userId: adminId,
        role: "Owner",
        joinedAt: new Date().toISOString(),
      },
    ],
    projects: [
      {
        id: projId,
        organizationId: orgId,
        name: "Frontier Foundation Lab",
        description: "Primary research workspace for model inference and evaluation pipelines.",
        environment: "Production",
        region: "us-east-1",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "proj_eval_staging",
        organizationId: orgId,
        name: "Benchmark Evaluation Sandbox",
        description: "Pre-deployment staging environment for testing model cards and quantizations.",
        environment: "Staging",
        region: "us-west-2",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    providers: [
      {
        id: "prov_local_01",
        organizationId: orgId,
        provider: "local",
        name: "Astropic Local Engine Runtime",
        region: "local-node",
        status: "connected",
        configuredAt: new Date().toISOString(),
        credentialsHint: "Host local container & process execution pool",
        actualResourcesActive: 1,
      },
      {
        id: "prov_aws_01",
        organizationId: orgId,
        provider: "aws",
        name: "AWS US-East-1 Cluster",
        region: "us-east-1",
        status: "credentials_missing",
        configuredAt: new Date().toISOString(),
        credentialsHint: "AWS_ACCESS_KEY_ID not configured",
        actualResourcesActive: 0,
      },
      {
        id: "prov_gcp_01",
        organizationId: orgId,
        provider: "gcp",
        name: "GCP Vertex Accelerator Pool",
        region: "us-central1",
        status: "credentials_missing",
        configuredAt: new Date().toISOString(),
        credentialsHint: "GCP_SERVICE_ACCOUNT_KEY not configured",
        actualResourcesActive: 0,
      },
    ],
    models: [
      {
        id: "mod_astro_7b",
        organizationId: orgId,
        projectId: projId,
        name: "Astropic-Reason-7B",
        slug: "astropic-reason-7b",
        description: "High-density instruction-tuned reasoning model optimized for code execution and tool orchestration.",
        family: "Astropic-Foundation",
        taskType: "Text generation",
        license: "Apache 2.0",
        isSelfTrained: false, // Honest label per requirements
        tags: ["reasoning", "tools", "vllm-compatible"],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        versions: [
          {
            id: "ver_astro_7b_v1_0",
            version: "v1.0.0",
            framework: "vLLM",
            artifactReference: "s3://astropic-weights/reason-7b/v1.0.0/",
            artifactSizeBytes: 14850000000,
            checksumSha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
            runtimeCompatibility: ["vLLM-Engine", "Astropic-Local-Runtime"],
            approved: true,
            modelCard: "# Astropic-Reason-7B Model Card\n\nOptimized for multi-step algorithmic reasoning, code verification, and function calling.",
            evaluationScore: {
              benchmark: "HumanEval",
              score: 78.4,
              metric: "Pass@1",
            },
            createdAt: new Date().toISOString(),
          },
        ],
      },
      {
        id: "mod_astro_embed_v1",
        organizationId: orgId,
        projectId: projId,
        name: "Astropic-Vector-Embed-Large",
        slug: "astropic-vector-embed-large",
        description: "1536-dimensional semantic representation model for cross-modal indexing and dense retrieval.",
        family: "Embedding-V3",
        taskType: "Embeddings",
        license: "MIT",
        isSelfTrained: false,
        tags: ["embeddings", "vector", "search"],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        versions: [
          {
            id: "ver_embed_v1_0",
            version: "v1.0.0",
            framework: "ONNX",
            artifactReference: "s3://astropic-weights/vector-embed/v1.0.0/",
            artifactSizeBytes: 1250000000,
            checksumSha256: "9f83c605e2211f4d8e01e80a7e7a145b22b109e3e56bcd000021b7654a938249",
            runtimeCompatibility: ["Triton-Inference", "Astropic-Local-Runtime"],
            approved: true,
            modelCard: "# Astropic Vector Embed Large\n\n1536 dimensions, MTEB retrieval average: 64.2.",
            evaluationScore: {
              benchmark: "MTEB Retrieval",
              score: 64.2,
              metric: "nDCG@10",
            },
            createdAt: new Date().toISOString(),
          },
        ],
      },
    ],
    deployments: [
      {
        id: "dep_live_reason_01",
        organizationId: orgId,
        projectId: projId,
        name: "astropic-reason-prod-01",
        modelId: "mod_astro_7b",
        modelVersionId: "ver_astro_7b_v1_0",
        runtime: "Astropic-Local-Runtime",
        provider: "local",
        region: "local-node",
        computeSpec: {
          cpuCores: 8,
          memoryGb: 32,
          gpuType: "NVIDIA RTX 4090 (Emulated/Local)",
          gpuCount: 1,
        },
        scalingPolicy: {
          minReplicas: 1,
          maxReplicas: 3,
          targetConcurrency: 16,
        },
        status: "Healthy",
        endpointUrl: "/api/v1/inference/dep_live_reason_01",
        apiKeyProtected: true,
        metrics: {
          requestsTotal: 1284,
          avgLatencyMs: 94.2,
          p95LatencyMs: 148.0,
          errorRatePercent: 0.08,
          activeReplicas: 1,
        },
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    trainingJobs: [
      {
        id: "job_train_881",
        organizationId: orgId,
        projectId: projId,
        name: "astropic-fine-tune-code-alpaca",
        modelSource: "Astropic-Reason-7B (v1.0.0)",
        datasetId: "ds_eval_dataset_01",
        framework: "PyTorch DDP",
        runtimeImage: "nvcr.io/nvidia/pytorch:24.01-py3",
        hardware: {
          gpuType: "NVIDIA A100-SXM4-80GB",
          gpuCount: 4,
          cpuCores: 32,
          ramGb: 128,
        },
        hyperparameters: {
          learning_rate: 0.00002,
          batch_size: 16,
          warmup_steps: 100,
          epochs: 3,
          weight_decay: 0.01,
        },
        status: "SUCCEEDED",
        budgetLimitMinorUnits: 8000,
        estimatedCostMinorUnits: 4320,
        maxRuntimeMinutes: 360,
        startedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        endedAt: new Date(Date.now() - 86400000 * 2 + 7200000).toISOString(),
        logs: [
          "[2026-10-14T10:00:00Z] Job initialized in isolated container sandbox.",
          "[2026-10-14T10:02:15Z] Checkpoint loaded: weights verified against SHA-256.",
          "[2026-10-14T10:35:10Z] Epoch 1/3 complete. Validation loss: 1.284.",
          "[2026-10-14T11:15:20Z] Epoch 2/3 complete. Validation loss: 1.091.",
          "[2026-10-14T12:00:00Z] Epoch 3/3 complete. Validation loss: 0.942.",
          "[2026-10-14T12:02:11Z] Output artifact synchronized to storage ref.",
        ],
        outputArtifactRef: "s3://astropic-models/checkpoints/job_train_881/final.safetensors",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
    ],
    datasets: [
      {
        id: "ds_eval_dataset_01",
        organizationId: orgId,
        projectId: projId,
        name: "Synthetic-Reasoning-Eval-10k",
        version: "v1.2",
        taskType: "Text generation",
        format: "JSONL",
        sizeBytes: 48500000,
        checksumSha256: "b45c21966a3458ef8a101b0f92b74070a2a1b9b9a6743bcae159a22f3068f44d",
        recordsCount: 10000,
        storageRef: "local://datasets/ds_eval_dataset_01.jsonl",
        sensitiveDataWarning: false,
        license: "CC-BY-4.0",
        intendedUse: "Benchmarking instruction adherence and multi-step reasoning capabilities.",
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
    ],
    experiments: [
      {
        id: "exp_reason_lr_sweep",
        organizationId: orgId,
        projectId: projId,
        name: "Reason-7B-LR-Decay-Comparison",
        modelId: "mod_astro_7b",
        datasetId: "ds_eval_dataset_01",
        hyperparameters: {
          lr: 2e-5,
          scheduler: "cosine",
          warmup: 0.05,
        },
        metrics: {
          loss: 0.942,
          evalLoss: 1.015,
          perplexity: 2.76,
          accuracy: 0.814,
          step: 2500,
          epoch: 3,
        },
        status: "Completed",
        hardwareInfo: "4x A100-SXM4-80GB",
        durationSeconds: 7200,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
    ],
    apiKeys: [
      {
        id: "key_demo_01",
        organizationId: orgId,
        projectId: projId,
        name: "Default Dev Console Key",
        keyPrefix: "ast_live_7c9f4e2...",
        keyHash: hashApiKey("ast_live_demo_key_astropic_2026_unrestricted"),
        scopes: ["inference:read", "inference:write", "models:read", "jobs:read"],
        expiresAt: new Date(Date.now() + 86400000 * 365).toISOString(),
        lastUsedAt: new Date().toISOString(),
        revoked: false,
        createdAt: new Date().toISOString(),
      },
    ],
    usageRecords: [
      {
        id: "usg_01",
        organizationId: orgId,
        projectId: projId,
        resourceType: "inference_tokens",
        quantity: 1450000,
        unit: "tokens",
        costCategory: "measured",
        amountMinorUnits: 290, // $2.90
        timestamp: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "usg_02",
        organizationId: orgId,
        projectId: projId,
        resourceType: "gpu_hour",
        quantity: 8,
        unit: "hours",
        costCategory: "measured",
        amountMinorUnits: 13960, // $139.60
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
    ],
    auditEvents: [
      {
        id: "aud_01",
        organizationId: orgId,
        actorUserId: adminId,
        actorEmail: "founder@astropic.cloud",
        action: "organization.created",
        resourceType: "Organization",
        resourceId: orgId,
        details: "Created organization Astropic Intelligence Lab",
        ipAddress: "127.0.0.1",
        timestamp: new Date(Date.now() - 86400000 * 7).toISOString(),
      },
      {
        id: "aud_02",
        organizationId: orgId,
        actorUserId: adminId,
        actorEmail: "founder@astropic.cloud",
        action: "deployment.provisioned",
        resourceType: "Deployment",
        resourceId: "dep_live_reason_01",
        details: "Deployed Astropic-Reason-7B to Local Runtime",
        ipAddress: "127.0.0.1",
        timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
      },
    ],
    ecosystemIntegrations: {
      aurix: {
        enabled: true,
        serviceEndpoint: "https://aurix.astropic.cloud/api/v1/orchestrator",
        status: "healthy",
      },
      aiStudio: {
        enabled: true,
        serviceEndpoint: "https://studio.astropic.cloud/api/v1/workspaces",
        status: "healthy",
      },
      apiPlatform: {
        enabled: true,
        serviceEndpoint: "https://api.astropic.cloud/v1",
        status: "healthy",
      },
      researchPlatform: {
        enabled: true,
        serviceEndpoint: "https://research.astropic.cloud/api/v1/evaluations",
        status: "healthy",
      },
    },
  };
}

export function readDatabase(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initial = getInitialData();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    const initial = getInitialData();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

export function writeDatabase(data: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
}
