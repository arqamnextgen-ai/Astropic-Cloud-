import { NextResponse } from "next/server";
import { LocalRuntimeAdapter, ExternalProviderAdapter } from "@/lib/providers";

export async function GET() {
  const local = LocalRuntimeAdapter.checkHealth();
  const aws = ExternalProviderAdapter.checkAws();
  const gcp = ExternalProviderAdapter.checkGcp();
  const azure = ExternalProviderAdapter.checkAzure();

  return NextResponse.json({
    status: "healthy",
    platform: "Astropic Cloud v0.1.0",
    timestamp: new Date().toISOString(),
    providers: [local, aws, gcp, azure],
    runtime: {
      node: process.version,
      architecture: process.arch,
      localRuntimeAvailable: true,
    },
  });
}
