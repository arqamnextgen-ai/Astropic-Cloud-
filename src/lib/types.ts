// ASTROPIC CLOUD Platform - Core Data Contracts and Domain Types

export type Role =
  | "Owner"
  | "Administrator"
  | "Developer"
  | "Researcher"
  | "Billing Manager"
  | "Read-only Viewer";

export type Environment = "Development" | "Staging" | "Production";

export interface User {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string; // Not sent to client
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  plan: "Free Developer" | "Research Grant" | "Scale Enterprise";
  spendingLimitMinorUnits: number; // e.g. 50000 = $500.00
  currentMonthSpendMinorUnits: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationMember {
  id: string;
  organizationId: string;
  userId: string;
  role: Role;
  joinedAt: string;
}

export interface Project {
  id: string;
  organizationId: string;
  name: string;
  description: string;
  environment: Environment;
  region: string;
  createdAt: string;
  updatedAt: string;
}

export type ProviderType = "aws" | "gcp" | "azure" | "local";

export interface ProviderConnection {
  id: string;
  organizationId: string;
  provider: ProviderType;
  name: string;
  region: string;
  status: "connected" | "misconfigured" | "credentials_missing" | "offline";
  configuredAt: string;
  credentialsHint?: string; // E.g. "arn:aws:iam::***... or project-id: astropic-***"
  actualResourcesActive: number;
}

export type TaskCategory =
  | "Text generation"
  | "Classification"
  | "Embeddings"
  | "Vision"
  | "Audio"
  | "Speech"
  | "Reranking"
  | "Custom models";

export interface ModelVersion {
  id: string;
  version: string;
  framework: "PyTorch" | "TensorFlow" | "vLLM" | "ONNX" | "GGUF" | "Safetensors";
  artifactReference: string; // S3 URI or local storage path
  artifactSizeBytes: number;
  checksumSha256: string;
  runtimeCompatibility: string[];
  approved: boolean;
  modelCard: string;
  evaluationScore?: {
    benchmark: string;
    score: number;
    metric: string;
  };
  createdAt: string;
}

export interface Model {
  id: string;
  organizationId: string;
  projectId?: string;
  name: string;
  slug: string;
  description: string;
  family: string; // e.g. "Astropic-Foundation", "Mistral", "Llama", "Embedding-V3"
  taskType: TaskCategory;
  license: string;
  isSelfTrained: boolean; // Honest flag: cannot claim self-trained unless verified
  versions: ModelVersion[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type DeploymentStatus =
  | "Draft"
  | "Queued"
  | "Provisioning"
  | "Starting"
  | "Healthy"
  | "Degraded"
  | "Failed"
  | "Stopping"
  | "Stopped";

export interface Deployment {
  id: string;
  organizationId: string;
  projectId: string;
  name: string;
  modelId: string;
  modelVersionId: string;
  runtime: "vLLM-Engine" | "Triton-Inference" | "Astropic-Local-Runtime" | "TorchServe";
  provider: ProviderType;
  region: string;
  computeSpec: {
    cpuCores: number;
    memoryGb: number;
    gpuType?: string; // e.g. "NVIDIA A100 80GB", "NVIDIA H100", "Local CPU Fallback"
    gpuCount: number;
  };
  scalingPolicy: {
    minReplicas: number;
    maxReplicas: number;
    targetConcurrency: number;
  };
  status: DeploymentStatus;
  endpointUrl: string;
  apiKeyProtected: boolean;
  metrics: {
    requestsTotal: number;
    avgLatencyMs: number;
    p95LatencyMs: number;
    errorRatePercent: number;
    activeReplicas: number;
  };
  createdAt: string;
  updatedAt: string;
}

export type JobLifecycleState =
  | "QUEUED"
  | "PROVISIONING"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED";

export interface TrainingJob {
  id: string;
  organizationId: string;
  projectId: string;
  name: string;
  modelSource: string;
  datasetId: string;
  framework: "PyTorch DDP" | "DeepSpeed" | "Ray Train" | "HuggingFace Accelerate";
  runtimeImage: string;
  hardware: {
    gpuType: string;
    gpuCount: number;
    cpuCores: number;
    ramGb: number;
  };
  hyperparameters: Record<string, string | number>;
  status: JobLifecycleState;
  budgetLimitMinorUnits: number;
  estimatedCostMinorUnits: number;
  maxRuntimeMinutes: number;
  startedAt?: string;
  endedAt?: string;
  logs: string[];
  outputArtifactRef?: string;
  createdAt: string;
}

export interface Dataset {
  id: string;
  organizationId: string;
  projectId: string;
  name: string;
  version: string;
  taskType: TaskCategory;
  format: "JSONL" | "Parquet" | "CSV" | "Arrow";
  sizeBytes: number;
  checksumSha256: string;
  recordsCount: number;
  storageRef: string;
  sensitiveDataWarning: boolean;
  license: string;
  intendedUse: string;
  createdAt: string;
}

export interface Experiment {
  id: string;
  organizationId: string;
  projectId: string;
  name: string;
  modelId: string;
  datasetId: string;
  hyperparameters: Record<string, string | number>;
  metrics: {
    loss?: number;
    evalLoss?: number;
    perplexity?: number;
    accuracy?: number;
    step?: number;
    epoch?: number;
  };
  status: "Running" | "Completed" | "Failed";
  hardwareInfo: string;
  durationSeconds: number;
  createdAt: string;
}

export interface ApiKeyRecord {
  id: string;
  organizationId: string;
  projectId: string;
  name: string;
  keyPrefix: string; // First 7 chars for display (e.g. "ast_live_...")
  keyHash: string; // SHA-256 hash of secret
  scopes: string[]; // ["inference:read", "inference:write", "models:read", "jobs:write"]
  expiresAt?: string;
  lastUsedAt?: string;
  revoked: boolean;
  createdAt: string;
}

export interface UsageRecord {
  id: string;
  organizationId: string;
  projectId: string;
  resourceType: "inference_tokens" | "gpu_hour" | "cpu_hour" | "storage_gb" | "network_egress";
  quantity: number;
  unit: string;
  costCategory: "measured" | "provider_reported" | "estimated" | "invoiced";
  amountMinorUnits: number; // In cents / integer minor currency units
  timestamp: string;
}

export interface AuditEvent {
  id: string;
  organizationId: string;
  actorUserId: string;
  actorEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface EcosystemIntegrationConfig {
  aurix: {
    enabled: boolean;
    serviceEndpoint: string;
    status: "healthy" | "disconnected";
  };
  aiStudio: {
    enabled: boolean;
    serviceEndpoint: string;
    status: "healthy" | "disconnected";
  };
  apiPlatform: {
    enabled: boolean;
    serviceEndpoint: string;
    status: "healthy" | "disconnected";
  };
  researchPlatform: {
    enabled: boolean;
    serviceEndpoint: string;
    status: "healthy" | "disconnected";
  };
}
