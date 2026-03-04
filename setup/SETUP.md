# Setup Guide — Music Business Skills

Full setup walkthrough. See [quickstart.md](quickstart.md) for the 5-minute version.

---

## Overview

Setting up musicbusinessskills involves four layers:
1. **Local environment** — Node.js, Claude Code
2. **MCP servers** — Airtable, Google Calendar, Gmail, image generation
3. **API keys** — Chartmetric, Spotify, Gemini
4. **Local files** — `.agents/` directory with your context and artist profiles

Most of this happens once. The environment-setup skill automates much of it.

---

## Option A: Automated Setup (Recommended)

Open Claude Code in the musicbusinessskills directory and say:
```
Help me set up my music business skills environment
```

The `environment-setup` skill will guide you through all steps interactively.

---

## Option B: Manual Setup

### 1. Prerequisites

**Node.js 20+**
```bash
node --version  # must be >= 20
# If needed: https://nodejs.org (LTS version)
```

**Claude Code**
```bash
npm install -g @anthropic-ai/claude-code
```

**Puppeteer** (for social asset generation)
```bash
npm install -g puppeteer
# Verify:
node -e "const p = require('puppeteer'); p.launch().then(b => { console.log('OK'); b.close(); })"
```

---

### 2. MCP Servers

Run these commands from your terminal. MCP servers give Claude Code access to your connected services.

**Airtable** (operational database — Required)
```bash
claude mcp add --transport http airtable https://mcp.airtable.com/mcp
```

**Google Calendar** (show dates, release dates, deadlines — Required)
```bash
claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp
```

**Gmail** (communications and outreach — Required)
```bash
claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp
```

**mcp-image / Nano Banana** (AI image generation — Recommended)
```bash
# Get free Gemini API key at: https://aistudio.google.com/apikey
claude mcp add mcp-image \
  --scope user \
  --env GEMINI_API_KEY=YOUR_GEMINI_API_KEY \
  --env IMAGE_OUTPUT_DIR=/absolute/path/to/musicbusinessskills/assets/generated \
  --env IMAGE_QUALITY=balanced \
  -- npx -y mcp-image
```

**Figma** (design context — Optional)
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

**Replicate** (alternative image generation — Optional)
```bash
# Requires REPLICATE_API_TOKEN from https://replicate.com/account/api-tokens
claude mcp add replicate \
  --scope user \
  -- npx -y @replicate/mcp-server
```

**Verify MCP connections:**
```bash
# In Claude Code:
/mcp
# All installed servers should show as "connected"
```

---

### 3. Local Directories

```bash
# From repo root:
mkdir -p .agents/artists
mkdir -p assets/generated
```

**Copy templates:**
```bash
cp templates/music-business-context.md .agents/music-business-context.md
cp templates/integrations-config.md .agents/integrations-config.md
cp templates/chartmetric-config.md .agents/chartmetric-config.md
```

**Verify `.gitignore`** contains:
```
.agents/
assets/generated/
```

---

### 4. Fill In Context Files

**`.agents/music-business-context.md`** — Your operation's context:
- Company name and your role
- Artists on your roster (stage names only)
- Priority territories
- Current goals

Open it and fill in the placeholders.

**`.agents/integrations-config.md`** — API keys and service connections:
- Airtable base ID (starts with `app`)
- Spotify API credentials (if using Spotify API features)
- Chartmetric API token (if you have access)
- Gemini API key (if using mcp-image)

---

### 5. Airtable Base Setup

**Option A: Create a new base**
1. Go to https://airtable.com → Create base
2. Name it "Music Business Ops" or similar
3. Import the schema: read `setup/airtable-schema.json` and ask Claude Code to help you create the tables
4. Note your base ID (from the URL: `https://airtable.com/appXXXX...`)

**Option B: Use existing base**
1. Verify these tables exist:
   - **Roster** — artist profiles
   - **Releases** — releases and recordings
   - **Shows** — live shows and events
   - **Tasks** — operational task list
   - **Contacts** — industry contacts
   - **Learnings** — operational learnings log
   - **Catalog** — track-level catalog data
   - **Campaigns** — marketing campaigns
2. If any tables are missing, add them using `airtable-schema.json` as reference

**Add base ID to `.agents/integrations-config.md`**.

---

### 6. Artist Profiles

Create a profile for each artist:
```bash
cp templates/artist-profile-template.md .agents/artists/artist-stage-name.md
```

Fill in the profile with:
- Stage name, genre, career stage
- Streaming data (monthly listeners, top markets)
- Catalog (all existing releases)
- Social handles
- Team contacts

---

### 7. Chartmetric (Optional)

If you have Chartmetric API access:
1. Go to your Chartmetric account → API settings → generate an API token
2. Open `.agents/chartmetric-config.md` and fill in:
   - API token
   - Chartmetric artist IDs for each roster artist (find in URL on app.chartmetric.com)

---

## Verification

After setup, ask Claude Code:
```
Check my setup
```

The environment-setup skill will verify everything and report status.

**Expected status:**
```
✅ Node.js 20+
✅ Airtable MCP connected
✅ Google Calendar MCP connected
✅ Gmail MCP connected
✅ .agents/ directory and context files
✅ Airtable base connected
✅ Artist profile(s) created
```

---

## Ongoing Maintenance

**Updating skills:**
```bash
git pull  # get latest skill updates
```

**Adding a new artist:**
```
Onboard a new artist named [Stage Name]
```
(triggers the onboarding workflow)

**Checking data:**
```
Run a data refresh for [artist]
```

**Quarterly planning:**
```
Run quarterly planning for Q[X]
```

---

## Credential Security

**What is gitignored (never committed):**

| Path | What it contains |
|------|-----------------|
| `.agents/` | Your context files, API tokens, artist profiles |
| `assets/` | Generated images, Figma captures, local exports |
| `package.json`, `package-lock.json` | Local tool dependencies (Puppeteer etc.) |
| `.env` | Environment variable overrides |
| `*.pem`, `*.key`, `*.secret` | Private keys and secrets |

**How to rotate a compromised key:**
1. Revoke immediately in the provider console (Gemini, Replicate, Airtable, etc.)
2. Generate a new key from the provider
3. Update the value in `.agents/integrations-config.md`
4. Update the MCP server config if the key is passed as an env var (e.g., re-run `claude mcp add mcp-image ...`)
5. Never use `git stash`, `git add -A`, or `git commit -am` without verifying what's staged

**Environment variable pattern:**
Use `.env.example` as a template — it shows which variables are needed without revealing values. Copy it:
```bash
cp .env.example .env
# Then fill in your actual values in .env
```

**Never sync `.agents/` to unencrypted cloud storage.**
If you use iCloud, Dropbox, or Google Drive, ensure `.agents/` is excluded from sync or the folder is encrypted at rest.

**Pre-push hook:**
A git pre-push hook is installed at `.git/hooks/pre-push`. It blocks pushes that contain:
- Any `.agents/` file paths
- Common credential patterns (Google API keys, GitHub tokens, Replicate tokens, etc.)

The hook is local-only (not committed). After a fresh clone, install it:
```bash
cp .git/hooks/pre-push.example .git/hooks/pre-push && chmod +x .git/hooks/pre-push
```
*(Or re-run the environment-setup skill which installs it automatically.)*

---

## Troubleshooting

**MCP server not connected:**
- Run `/mcp` in Claude Code to check status
- Re-run the `claude mcp add` command for the failing server
- Check network connectivity and authentication

**Airtable not finding tables:**
- Verify base ID in `.agents/integrations-config.md` starts with `app`
- Verify table names match exactly (case-sensitive)

**Chartmetric API returning 401:**
- Token may have expired — generate a new one from Chartmetric account settings

**Puppeteer not working:**
- Try local install: `npm install puppeteer` from repo root
- Ensure Chrome/Chromium dependencies are installed (Linux only — macOS has them bundled)

**"I don't see my artist's data":**
- Ensure Spotify for Artists is claimed for that artist
- Data may take 24-48 hours after claiming to populate
