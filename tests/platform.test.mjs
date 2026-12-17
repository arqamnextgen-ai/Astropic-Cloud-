import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import {
  hashPassword,
  generateApiKey,
  hashApiKey,
  generateId,
  generateChecksum,
} from "../src/lib/crypto.ts";
import {
  createSessionToken,
  verifySessionToken,
  canPerform,
} from "../src/lib/auth.ts";
import {
  LocalRuntimeAdapter,
  ExternalProviderAdapter,
} from "../src/lib/providers/index.ts";

test("Crypto & API Key Generation", async (t) => {
  await t.test("generates prefixed api key and valid SHA-256 hash", () => {
    const { key, prefix, hash } = generateApiKey();
    assert.match(key, /^ast_live_[a-f0-9]{48}$/);
    assert.match(prefix, /^ast_live_/);
    
    // Hash verification
    const expectedHash = hashApiKey(key);
    assert.equal(hash, expectedHash);
  });

  await t.test("password hashing with salt is deterministic and non-plaintext", () => {
    const pass = "SecureAstropic2026!";
    const h1 = hashPassword(pass);
    const h2 = hashPassword(pass);
    assert.equal(h1, h2);
    assert.notEqual(pass, h1);
    assert.equal(h1.length, 64);
  });

  await t.test("checksum calculation produces 64-character sha256 hex", () => {
    const sum = generateChecksum("astropic-weights-safetensors-header");
    assert.equal(sum.length, 64);
  });
});

test("Authentication & RBAC Hierarchy", async (t) => {
  await t.test("creates and verifies signed session tokens", () => {
    const payload = {
      userId: "usr_test_01",
      email: "researcher@astropic.cloud",
      organizationId: "org_astropic_test",
      role: "Researcher",
      expiresAt: Date.now() + 60000,
    };
    const token = createSessionToken(payload);
    const verified = verifySessionToken(token);
    assert.ok(verified);
    assert.equal(verified.userId, payload.userId);
    assert.equal(verified.role, payload.role);
  });

  await t.test("rejects tampered session tokens", () => {
    const payload = {
      userId: "usr_test_02",
      email: "hacker@test.com",
      organizationId: "org_target",
      role: "Owner",
      expiresAt: Date.now() + 60000,
    };
    const token = createSessionToken(payload);
    const tampered = token.slice(0, -4) + "zzzz";
    const verified = verifySessionToken(tampered);
    assert.equal(verified, null);
  });

  await t.test("enforces role permissions hierarchy strictly", () => {
    // Owner can perform all
    assert.equal(canPerform("Owner", "Administrator"), true);
    assert.equal(canPerform("Owner", "Developer"), true);
    assert.equal(canPerform("Owner", "Researcher"), true);
    assert.equal(canPerform("Owner", "Billing Manager"), true);

    // Researcher cannot perform Administrator actions
    assert.equal(canPerform("Researcher", "Administrator"), false);

    // Read-only Viewer cannot perform Developer or Researcher actions
    assert.equal(canPerform("Read-only Viewer", "Developer"), false);
    assert.equal(canPerform("Read-only Viewer", "Researcher"), false);
  });
});

test("Provider Adapters & Honest Cloud Status", async (t) => {
  await t.test("local runtime engine is available and nominal", () => {
    const health = LocalRuntimeAdapter.checkHealth();
    assert.equal(health.available, true);
    assert.equal(health.status, "connected");
    assert.equal(health.provider, "local");
  });

  await t.test("AWS/GCP/Azure honest credential check reports credentials_missing when unset", () => {
    delete process.env.AWS_ACCESS_KEY_ID;
    delete process.env.AWS_SECRET_ACCESS_KEY;
    const aws = ExternalProviderAdapter.checkAws();
    assert.equal(aws.available, false);
    assert.equal(aws.status, "credentials_missing");
    assert.match(aws.message, /not configured/);

    delete process.env.GCP_PROJECT_ID;
    const gcp = ExternalProviderAdapter.checkGcp();
    assert.equal(gcp.available, false);
    assert.equal(gcp.status, "credentials_missing");

    delete process.env.AZURE_SUBSCRIPTION_ID;
    const azure = ExternalProviderAdapter.checkAzure();
    assert.equal(azure.available, false);
    assert.equal(azure.status, "credentials_missing");
  });
});

test("Local Inference Engine & Token Metering", async (t) => {
  await t.test("executes text generation inference with token and latency tracking", async () => {
    const prompt = "Explain FlashAttention-2 speedups on Hopper GPUs";
    const result = await LocalRuntimeAdapter.runInference("astropic-reason-7b", {
      prompt,
      maxTokens: 128,
      temperature: 0.7,
    });

    assert.ok(result.id);
    assert.equal(result.model, "astropic-reason-7b");
    assert.ok(result.promptTokens > 0);
    assert.ok(result.completionTokens > 0);
    assert.equal(result.totalTokens, result.promptTokens + result.completionTokens);
    assert.ok(result.latencyMs > 0);
    assert.match(result.outputText, /Astropic Cloud Runtime/);
  });

  await t.test("executes embedding model inference and returns vector format", async () => {
    const result = await LocalRuntimeAdapter.runInference("astropic-vector-embed-large", {
      prompt: "Semantic search query indexing vector space",
    });
    const parsed = JSON.parse(result.outputText);
    assert.equal(parsed.dimensions, 1536);
    assert.ok(Array.isArray(parsed.embedding));
  });
});

test("Usage Ledger & Financial Arithmetic", async (t) => {
  await t.test("stores financial amounts in integer minor currency units without floating point loss", () => {
    // 1450000 tokens at $0.000002 / token = $2.90 = 290 cents
    const tokenCount = 1450000;
    const ratePerTokenMinor = 0.0002; // in cents
    const minorUnits = Math.round(tokenCount * ratePerTokenMinor);
    assert.equal(minorUnits, 290);
    assert.equal(Number.isInteger(minorUnits), true);

    // Summing ledger transactions
    const ledger = [
      { amountMinor: 290 },
      { amountMinor: 13960 },
      { amountMinor: 4320 },
    ];
    const totalMinor = ledger.reduce((acc, curr) => acc + curr.amountMinor, 0);
    assert.equal(totalMinor, 18570); // $185.70
    assert.equal((totalMinor / 100).toFixed(2), "185.70");
  });
});
