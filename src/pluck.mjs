// Pluck MCP + x402 starter client. Zero dependencies, Node >= 18.
const BASE = process.env.PLUCK_BASE_URL ?? "https://plucklive.com";

export async function mcpCall(method, params = {}, id = 1) {
  const res = await fetch(`${BASE}/api/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`MCP ${method} failed: HTTP ${res.status}`);
  return res.json();
}

export async function discover() {
  const res = await fetch(`${BASE}/.well-known/x402.json`);
  if (!res.ok) throw new Error(`discovery failed: HTTP ${res.status}`);
  return res.json();
}

// Fetch an x402 endpoint without payment and decode the 402 challenge.
// To actually pay, wrap fetch with @x402/fetch (Base USDC) or pass an
// x-pluck-key header; see README.
export async function x402Challenge(path) {
  const headers = process.env.PLUCK_API_KEY ? { "x-pluck-key": process.env.PLUCK_API_KEY } : {};
  const res = await fetch(`${BASE}${path}`, { headers });
  const body = await res.json().catch(() => null);
  const encoded = res.headers.get("payment-required");
  const challenge = encoded ? JSON.parse(Buffer.from(encoded, "base64").toString("utf8")) : null;
  return { status: res.status, challenge, body };
}
