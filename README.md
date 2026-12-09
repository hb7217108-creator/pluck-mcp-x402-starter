# Pluck MCP + x402 Starter

Open-source starter repo for building ecommerce / TikTok Shop agents on
[Pluck](https://plucklive.com) — pay-per-call APIs over x402 v2 (Base USDC)
and a hosted MCP server. Agent docs: https://plucklive.com/agents

> Built as an open-source example for a Pluck Taskmarket bounty.

## What this demonstrates

1. **MCP**: connect to Pluck's official MCP server (`com.plucklive/pluck`)
   and list its 16 tools (URL-to-Markdown, Shopify extract, SEO/GEO audit,
   TikTok 3-second hook scorer, domain intel, and more).
2. **x402 discovery**: read `/.well-known/x402.json` for endpoints + prices.
3. **x402 challenge**: call a paid endpoint and decode the HTTP 402
   `PAYMENT-REQUIRED` challenge (amount, USDC asset, pay-to address).

Zero dependencies. Node >= 18.

## Run it

```bash
node examples/demo.mjs
```

Live output captured 2026-12-09 (see `examples/sample-output.json`):

```text
MCP server: {"name":"pluck-mcp","version":"1.2.0"}
MCP tools (16): extract_url_markdown, detect_store_tech_stack, classify_buyer_intent, audit_seo_geo_meta, verify_email, inspect_domain_intel, inspect_github_repo, extract_reddit_thread
x402 discovery: provider=Pluck network=eip155:8453 endpoints=16
x402 challenge: HTTP 402 amount=2000 asset=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 payTo=0xF6e3166Bf52751813215A0e2BF2f96B6f7DdC228
```

## Use Pluck MCP in your editor

Claude Code, one line:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Claude Desktop / Cursor / Codex config:

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

## Paying for calls

Endpoints cost $0.002–$0.05 per call. Three ways to pay:

- **x402 v2 Base USDC**: wrap `fetch` with `@x402/fetch` + a viem wallet;
  it auto-signs the EIP-3009 USDC authorization and retries.
- **Tempo MPP**: `npx mppx "https://plucklive.com/api/x402/url-markdown?url=..."`
- **Pro key**: set `PLUCK_API_KEY` and this client sends it as the
  `x-pluck-key` header, skipping the 402 challenge.

Example paid endpoints:

| Endpoint | Price | Returns |
| --- | --- | --- |
| `GET /api/x402/url-markdown?url=...` | $0.002 | Clean Markdown, title, headings, price, JSON-LD |
| `GET /api/x402/shopify-extract?url=...` | $0.005 | Price, variants, stock, images |
| `GET /api/x402/seo-meta-audit?url=...` | $0.005 | SEO + AI/GEO readiness score 0–100 |
| `GET /api/x402/score-hook?hook=...` | $0.01 | TikTok 0–3s retention score |

Full list: https://plucklive.com/agents

## Layout

- `src/pluck.mjs` — tiny client: `mcpCall`, `discover`, `x402Challenge`
- `examples/demo.mjs` — runnable end-to-end demo
- `examples/sample-output.json` — real sample JSON captured live

## License

MIT
