import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { readDatabase } from "@/lib/db";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  return NextResponse.json({
    integrations: db.ecosystemIntegrations,
    docs: {
      aurix: "Allows AURIX autonomous agents to trigger serverless inference jobs via scoped tokens.",
      aiStudio: "Facilitates fine-tuning and model card deployment directly from Astropic AI Studio canvas.",
      apiPlatform: "Empowers the API gateway with dedicated autoscaling inference clusters.",
      researchPlatform: "Orchestrates multi-GPU distributed evaluation benchmarks.",
    },
  });
}
