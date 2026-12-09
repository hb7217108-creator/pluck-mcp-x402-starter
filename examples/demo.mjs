import { mcpCall, discover, x402Challenge } from "../src/pluck.mjs";

const init = await mcpCall("initialize", {
  protocolVersion: "2025-03-26",
  capabilities: {},
  clientInfo: { name: "pluck-starter", version: "1.0.0" },
});
console.log("MCP server:", JSON.stringify(init.result.serverInfo));

const tools = await mcpCall("tools/list", {}, 2);
const names = (tools.result?.tools ?? []).map((t) => t.name);
console.log(`MCP tools (${names.length}):`, names.slice(0, 8).join(", "));

const discovery = await discover();
console.log(`x402 discovery: provider=${discovery.provider} network=${discovery.network} endpoints=${discovery.endpoints.length}`);

const { status, challenge } = await x402Challenge("/api/x402/domain-intel?domain=plucklive.com");
const accept = challenge?.accepts?.[0];
console.log(`x402 challenge: HTTP ${status} amount=${accept?.amount} asset=${accept?.asset} payTo=${accept?.payTo}`);
