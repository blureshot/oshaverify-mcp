# OSHAVerify MCP server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-blureshot-oshaverify-mcp-bb49df85/badge.svg)](https://www.tensorblock.co/mcp/servers/github-blureshot-oshaverify-mcp-bb49df85)

[OSHAVerify](https://oshaverify.com/?utm_source=github&utm_medium=readme&utm_campaign=oshaverify-mcp) returns the five-year OSHA record of an employer from public US Department of Labor data: inspections, citation items, standards and penalties. It also lists establishments cited in the last 90 days and screens vendor lists.

- **Remote endpoint (Streamable HTTP):** `https://oshaverify.com/mcp`
- **Official MCP Registry:** `com.oshaverify/osha-violations-lookup`
- **API docs:** https://oshaverify.com/osha-data-api/?utm_source=github&utm_medium=readme&utm_campaign=oshaverify-mcp
- **Pricing:** https://oshaverify.com/pricing/?utm_source=github&utm_medium=readme&utm_campaign=oshaverify-mcp
- **Auth:** optional `Authorization: Bearer <OSHAVerify API key>`. Without a key the free tools work with a daily limit.

## Tools

| Tool | What it does | Key needed |
| --- | --- | --- |
| `search_companies` | Employers with OSHA inspections by name or city (10 results) | No |
| `get_company_safety_record` | Five-year record of one employer: totals, flag, 10 latest inspections. Pro: up to 200 with every citation item | No |
| `get_inspection` | One inspection with its citation items, standards and penalties | No |
| `get_standard` | How often a 29 CFR standard is cited and its average serious penalty | No |
| `list_recent_citations` | Establishments cited in the last N days. Free: 10 row preview of page 1. Pro: 100 rows per page, every page | Preview free |
| `screen_vendors` | Match up to 100 vendors by legal name and state and return the worst record flag | Yes |

## Free and paid

Without a key the server returns single records and short previews, 100 calls per day per IP. Paid products are never returned for free: when a call reaches one, the result includes `paid_options` with the price and the page where a person can buy it.

| Product | Price | What you get |
| --- | --- | --- |
| Safety dossier | $5 one time | Full record of one employer with every citation item as PDF and CSV |
| State CSV of recently cited employers | $15 one time | Every establishment cited in one state in the window |
| Pro | $29 per month | API key with a higher daily limit, every citation item, every page of recent citations, vendor screening |

Buy or manage a plan at https://oshaverify.com/pricing/?utm_source=github&utm_medium=readme&utm_campaign=oshaverify-mcp.

## Connect

### Remote (recommended)

Claude Code:

```bash
claude mcp add --transport http oshaverify https://oshaverify.com/mcp
# with a key:
claude mcp add --transport http oshaverify https://oshaverify.com/mcp --header "Authorization: Bearer $OSHAVERIFY_API_KEY"
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "oshaverify": {
      "url": "https://oshaverify.com/mcp",
      "headers": {
        "Authorization": "Bearer your_pro_key"
      }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "oshaverify": {
      "type": "http",
      "url": "https://oshaverify.com/mcp",
      "headers": {
        "Authorization": "Bearer ${input:oshaverify-key}"
      }
    }
  },
  "inputs": [
    {
      "id": "oshaverify-key",
      "type": "promptString",
      "description": "OSHAVerify API key",
      "password": true
    }
  ]
}
```

Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.oshaverify]
url = "https://oshaverify.com/mcp"
bearer_token_env_var = "OSHAVERIFY_API_KEY"
```

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "oshaverify": {
      "type": "remote",
      "url": "https://oshaverify.com/mcp",
      "headers": {
        "Authorization": "Bearer {env:OSHAVERIFY_API_KEY}"
      }
    }
  }
}
```

Claude (claude.ai, Desktop): Settings, Connectors, Add custom connector, URL `https://oshaverify.com/mcp`.

### Gemini CLI

```bash
gemini extensions install https://github.com/blureshot/oshaverify-mcp
```

The extension manifest `gemini-extension.json` connects Gemini CLI to the remote endpoint.

### Local stdio (for clients without remote MCP support)

This repository contains a small stdio bridge to the hosted server, built on [mcp-remote](https://github.com/geelen/mcp-remote):

```json
{
  "mcpServers": {
    "oshaverify": {
      "command": "npx",
      "args": [
        "-y",
        "github:blureshot/oshaverify-mcp"
      ],
      "env": {
        "OSHAVERIFY_API_KEY": "your_pro_key"
      }
    }
  }
}
```

`OSHAVERIFY_API_KEY` is optional. `OSHAVERIFY_MCP_URL` overrides the endpoint.

## Example prompts

- Find the OSHA record of Acme Roofing in Dallas, Texas.
- What does OSHA standard 1926.501 cover and what is its average serious penalty?
- Show a preview of employers cited in Ohio in the last 30 days.

## Quick test

```bash
curl -s -X POST https://oshaverify.com/mcp -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Data and limits

The server is stateless and read only, except the monitor tools of Uppinger. Records come from public US government sources where the product is a federal data lookup, and a match by name is a lead that a person must confirm.

Support: support@oshaverify.com

## License

MIT for the code in this repository. The hosted service has its own terms: https://oshaverify.com/terms/
