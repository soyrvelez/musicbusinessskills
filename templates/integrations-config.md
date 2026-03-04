# Integrations Config

API keys, tokens, and connection details for all integrated services.
Store at `.agents/integrations-config.md` — gitignored, NEVER committed to any repository.

---

## Airtable

**Base ID:** appXXXXXXXXXXXX
**Base name:** [Your base name]

**Table IDs (find in API docs for your base):**
- Roster table: tblXXXXXXXXXXXXXX
- Releases table: tblXXXXXXXXXXXXXX
- Shows table: tblXXXXXXXXXXXXXX
- Tasks table: tblXXXXXXXXXXXXXX
- Contacts table: tblXXXXXXXXXXXXXX
- Learnings table: tblXXXXXXXXXXXXXX
- Catalog table: tblXXXXXXXXXXXXXX
- Campaigns table: tblXXXXXXXXXXXXXX

**MCP connection:** Installed via `claude mcp add --transport http airtable https://mcp.airtable.com/mcp`

---

## Google Calendar

**MCP connection:** Installed via `claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp`
**Primary calendar ID:** [your-email@gmail.com or calendar ID]
**Music/show calendar ID:** [separate calendar if used]

---

## Gmail

**MCP connection:** Installed via `claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp`
**Primary email:** [your email]

---

## Gemini / mcp-image (Nano Banana)

**GEMINI_API_KEY:** [your key from https://aistudio.google.com/apikey]
**IMAGE_OUTPUT_DIR:** [absolute path to assets/generated/]
**IMAGE_QUALITY:** balanced

**MCP connection:** Installed via `claude mcp add mcp-image --scope user ...`

---

## Spotify API

**Client ID:** [from https://developer.spotify.com/dashboard]
**Client Secret:** [from Spotify Developer Dashboard]
**Redirect URI:** http://localhost:8888/callback

**Artist URIs (for API calls):**
- [Artist Name]: spotify:artist:XXXXXXXXXXXXXXXXXXXXXXXX
- [Artist Name]: spotify:artist:XXXXXXXXXXXXXXXXXXXXXXXX

**Note:** Spotify for Artists (editorial pitching, analytics) is separate from the Spotify API (data querying). Spotify for Artists uses your Spotify account login, not these API credentials.

---

## Chartmetric

**See `.agents/chartmetric-config.md` for full Chartmetric configuration.**

Quick reference:
- API Base URL: https://api.chartmetric.com/api
- Token: see chartmetric-config.md

---

## Distribution

**Primary distributor:** [DistroKid / TuneCore / CD Baby / AWAL / The Orchard / other]
**Account email:** [distributor login email]
**Dashboard URL:** [distributor dashboard URL]

**Label name (as appears on releases):** [your label name or artist name]

**Additional distributors (if any):**
- [Distributor 2]: [account email]

---

## Replicate (if installed)

**REPLICATE_API_TOKEN:** [from https://replicate.com/account/api-tokens]
**MCP connection:** Installed via `claude mcp add replicate --scope user ...`

---

## Figma (if installed)

**MCP connection:** Installed via `claude mcp add --transport http figma https://mcp.figma.com/mcp`
**Authentication:** OAuth (handled in browser)
**Brand template file URL:** [Figma file URL with your brand templates]

---

## Google Drive

**MCP connection:** Installed via Gmail MCP (shares auth)
**Press kit folder:** [Google Drive folder URL or ID]
**Contracts folder:** [Google Drive folder URL or ID]
**Assets folder:** [Google Drive folder URL or ID]

---

## Miscellaneous

**ToneDen / Feature.fm (pre-save links):** [account URL]
**Mailchimp / Klaviyo (email marketing):** [account URL]
**Linktree / bio link:** [URL]

---

## Security Notes

- NEVER share this file
- NEVER commit to git (`.gitignore` covers `.agents/`)
- Rotate API keys periodically
- If any key is compromised, revoke immediately at the source
- Keep a secure offline backup of this file
