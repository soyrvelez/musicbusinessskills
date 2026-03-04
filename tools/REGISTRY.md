# Tools Registry — Music Business Skills

Index of all integrations used by skills in this repo.

---

## Integration Index

| Tool | Type | Required | Skills That Use It | Doc |
|------|------|---------|-------------------|-----|
| Airtable | MCP (HTTP) | Yes | All skills | [airtable.md](integrations/airtable.md) |
| Google Calendar | MCP (HTTP) | Yes | workflow-orchestrator, release-planning, content-calendar | [google-calendar.md](integrations/google-calendar.md) |
| Gmail | MCP (HTTP) | Yes | show-advancing, press-kit, email-marketing, outreach skills | [gmail.md](integrations/gmail.md) |
| mcp-image (Nano Banana) | MCP (stdio) | Recommended | social-asset-gen, ad-creative-music | [mcp-image-nano-banana.md](integrations/mcp-image-nano-banana.md) |
| Figma MCP | MCP (HTTP) | Optional | social-asset-gen, visual-identity | [figma-mcp.md](integrations/figma-mcp.md) |
| Replicate MCP | MCP (stdio) | Optional | social-asset-gen (alternative image gen) | [replicate.md](integrations/replicate.md) |
| Chartmetric API | REST API | Optional | streaming-analytics, chartmetric-queries, audience-insights, competitive-analysis | [chartmetric.md](integrations/chartmetric.md) |
| Spotify API | REST API | Optional | streaming-analytics, catalog-audit, metadata-management | [spotify-api.md](integrations/spotify-api.md) |
| Google Drive | Via Gmail MCP | Optional | press-kit, contract-review, label-services | [google-drive.md](integrations/google-drive.md) |
| Puppeteer | npm library | Recommended | social-asset-gen | [puppeteer.md](integrations/puppeteer.md) |

---

## Quick Install Reference

```bash
# Required MCPs
claude mcp add --transport http airtable https://mcp.airtable.com/mcp
claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp
claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp

# Recommended
claude mcp add mcp-image --scope user \
  --env GEMINI_API_KEY=YOUR_KEY \
  --env IMAGE_OUTPUT_DIR=/path/to/assets/generated \
  -- npx -y mcp-image

npm install -g puppeteer

# Optional
claude mcp add --transport http figma https://mcp.figma.com/mcp
claude mcp add replicate --scope user -- npx -y @replicate/mcp-server
```

---

## Configuration Storage

All API keys and connection details live in `.agents/integrations-config.md` (gitignored, never committed).
Chartmetric-specific config lives in `.agents/chartmetric-config.md`.

---

## Verification

```bash
# In Claude Code:
/mcp
# All MCP servers should show "connected"
```

Or say: **"Check my setup"** to run the environment-setup skill verification.
