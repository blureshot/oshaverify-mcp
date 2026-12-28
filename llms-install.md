# Installing the OSHAVerify MCP server in Cline

OSHAVerify is a hosted remote MCP server. Nothing needs to be built or installed locally.

- Endpoint (Streamable HTTP): `https://oshaverify.com/mcp`
- Auth: none for the free tier (100 calls per day per IP, single records and short previews). An API key is optional and goes in the `Authorization` header.

## Steps

1. Open the Cline MCP settings file (`cline_mcp_settings.json`): MCP Servers, Installed, Configure MCP Servers.
2. Add this entry to `mcpServers`:

```json
{
  "mcpServers": {
    "oshaverify": {
      "type": "streamableHttp",
      "url": "https://oshaverify.com/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

3. With an API key, add a header to the same entry:

```json
"headers": { "Authorization": "Bearer YOUR_OSHAVERIFY_API_KEY" }
```

4. Save the file. Cline connects and lists the tools.

## Check

Ask Cline: "What does OSHA standard 1926.501 cover and what is its average serious penalty?"

If the client has no remote MCP support, use the local stdio bridge from the README: `npx -y github:blureshot/oshaverify-mcp` (Node 18+).
