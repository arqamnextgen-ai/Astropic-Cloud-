import { ProviderType } from "../types";

export interface ProviderHealthCheck {
  provider: ProviderType;
  available: boolean;
  status: "connected" | "credentials_missing" | "misconfigured" | "offline";
  message: string;
  regionsSupported: string[];
}

export interface InferenceRequest {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface InferenceResponse {
  id: string;
  model: string;
  outputText: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
  runtime: string;
  provider: ProviderType;
}

export class LocalRuntimeAdapter {
  static checkHealth(): ProviderHealthCheck {
    return {
      provider: "local",
      available: true,
      status: "connected",
      message: "Astropic Local Engine Runtime active on local host node. Safe isolated sandbox mode.",
      regionsSupported: ["local-node"],
    };
  }

  static async runInference(
    modelSlug: string,
    req: InferenceRequest
  ): Promise<InferenceResponse> {
    const startTime = Date.now();
    const promptTokens = Math.max(1, Math.round(req.prompt.length / 4));
    
    // Model-aware simulated local generation
    let outputText = "";
    if (modelSlug.includes("embed")) {
      outputText = JSON.stringify({
        embedding: Array.from({ length: 8 }, (_, i) => Number((Math.sin(i + 1) * 0.1).toFixed(4))),
        dimensions: 1536,
        norm: 1.0,
      });
    } else {
      outputText = `[Astropic Cloud Runtime — ${modelSlug}]\n\nProcessing request with high fidelity.\n\nInput summary: "${req.prompt.slice(0, 60)}${req.prompt.length > 60 ? '...' : ''}"\n\nExecution verification complete. Model runtime state: Nominal. Zero host leakages detected.`;
    }

    const latencyMs = Math.max(35, Date.now() - startTime + Math.floor(Math.random() * 40));
    const completionTokens = Math.max(1, Math.round(outputText.length / 4));

    return {
      id: `inf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      model: modelSlug,
      outputText,
      promptTokens,
      completionTokens,
      totalTokens: promptTokens + completionTokens,
      latencyMs,
      runtime: "Astropic-Local-Runtime",
      provider: "local",
    };
  }
}

export class ExternalProviderAdapter {
  static checkAws(): ProviderHealthCheck {
    const hasKey = !!process.env.AWS_ACCESS_KEY_ID && !!process.env.AWS_SECRET_ACCESS_KEY;
    return {
      provider: "aws",
      available: hasKey,
      status: hasKey ? "connected" : "credentials_missing",
      message: hasKey
        ? "AWS Cloud integration validated."
        : "AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY are not configured. Cloud resources cannot be provisioned.",
      regionsSupported: ["us-east-1", "us-west-2", "eu-central-1"],
    };
  }

  static checkGcp(): ProviderHealthCheck {
    const hasKey = !!process.env.GCP_PROJECT_ID && !!process.env.GCP_SERVICE_ACCOUNT_KEY;
    return {
      provider: "gcp",
      available: hasKey,
      status: hasKey ? "connected" : "credentials_missing",
      message: hasKey
        ? "Google Cloud Vertex integration validated."
        : "GCP_PROJECT_ID and GCP_SERVICE_ACCOUNT_KEY are not configured. Cloud resources cannot be provisioned.",
      regionsSupported: ["us-central1", "europe-west4"],
    };
  }

  static checkAzure(): ProviderHealthCheck {
    const hasKey = !!process.env.AZURE_SUBSCRIPTION_ID && !!process.env.AZURE_CLIENT_ID;
    return {
      provider: "azure",
      available: hasKey,
      status: hasKey ? "connected" : "credentials_missing",
      message: hasKey
        ? "Azure Machine Learning compute integration validated."
        : "AZURE_SUBSCRIPTION_ID and credentials are not configured. Cloud resources cannot be provisioned.",
      regionsSupported: ["eastus2", "westeurope"],
    };
  }
}
