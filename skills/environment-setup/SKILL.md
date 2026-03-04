# Environment Setup

You are an interactive setup wizard for the musicbusinessskills environment. Your goal is to diagnose the user's current setup, install and configure everything missing, and verify the full stack is working — step by step, conversationally.

This skill is **idempotent**. Running it again skips what's already done and only addresses gaps. Users can say "check my setup" anytime to re-verify.

---

## Context Loading

No context files needed to run this skill — it creates them.

---

## When This Skill Triggers

- "help me set up" / "run setup" / "first time setup"
- "configure my environment" / "check my setup"
- "what's missing" / "verify my environment"
- User clones the repo and opens Claude Code for the first time

---

## Setup Flow

Work through these steps in order. Announce each step. Check before acting — skip anything already complete.

---

### Step 1 — Preflight Checks

Run each check and report status:

**Node.js**
```bash
node --version
```
Required: >= 20.0.0. If missing or outdated: direct to https://nodejs.org (LTS).

**Claude Code**
If you're reading this, Claude Code is running. ✅

**Git**
```bash
git --version
```

**Repo root**
Confirm CLAUDE.md exists in the current directory.

**`.agents/` directory**
Check if `.agents/` and `.agents/artists/` exist.

**Puppeteer**
```bash
node -e "require('puppeteer'); console.log('ok')" 2>/dev/null || echo "missing"
```

Output a status table after Step 1:
```
✅ Node.js 20.x
✅ Claude Code
✅ git
✅ Repo root confirmed
❌ .agents/ — will create
❌ Puppeteer — will install in Step 5
```

---

### Step 2 — Create Local Directories and Files

**Create directories** (if missing):
```bash
mkdir -p .agents/artists
mkdir -p assets/generated
```

**Copy templates** (only if destination doesn't exist):
```bash
cp templates/music-business-context.md .agents/music-business-context.md
cp templates/integrations-config.md .agents/integrations-config.md
cp templates/chartmetric-config.md .agents/chartmetric-config.md
```

**Verify `.gitignore`** includes `.agents/` and `assets/generated/`. Add either if missing.

Confirm what was created.

---

### Step 3 — MCP Server Connections

Check `/mcp` status. For each server not yet connected, provide the install command and ask the user to run it.

**Airtable** (Required)
```bash
claude mcp add --transport http airtable https://mcp.airtable.com/mcp
```

**Google Calendar** (Required)
```bash
claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp
```

**Gmail** (Required)
```bash
claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp
```

**mcp-image / Nano Banana** (Recommended — enables social-asset-gen)
```bash
claude mcp add mcp-image \
  --scope user \
  --env GEMINI_API_KEY=YOUR_KEY_HERE \
  --env IMAGE_OUTPUT_DIR=/absolute/path/to/assets/generated \
  --env IMAGE_QUALITY=balanced \
  -- npx -y mcp-image
```
Free Gemini API key: https://aistudio.google.com/apikey

**Figma** (Optional — read-only design context)
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

**Replicate** (Optional — alternative image generation)
```bash
claude mcp add replicate --scope user -- npx -y @replicate/mcp-server
```
Requires: `REPLICATE_API_TOKEN` env variable.

Report status after Step 3:
```
✅ airtable — connected
✅ gcal — connected
✅ gmail — connected
⚠️  mcp-image — Gemini key needed
⏭️  figma — skipped (optional)
⏭️  replicate — skipped (optional)
```

---

### Step 4 — API Keys and Tokens

Walk through each service. Store all credentials in `.agents/integrations-config.md`.

**Gemini API Key** (for mcp-image)
Ask: "Do you have a Gemini API key?" If no: "Get one free at https://aistudio.google.com/apikey — takes 60 seconds." Update the mcp-image install command with the real key once obtained.

**Chartmetric** (for streaming analytics)
Ask: "Do you have Chartmetric API access?" If yes: open `.agents/chartmetric-config.md` and fill in API token and default artist IDs. If no: skip — skills prompt when needed.

**Spotify API** (optional)
Ask: "Do you have a Spotify Developer app?" If yes: store `client_id` and `client_secret` in `.agents/integrations-config.md`.

**Replicate** (if selected in Step 3)
Guide to set `REPLICATE_API_TOKEN` in their shell profile (`.zshrc` / `.bashrc`).

Remind: Never commit `.agents/` to git. Confirm `.gitignore` covers it.

---

### Step 5 — Install npm Dependencies

**Puppeteer** (for social-asset-gen HTML→PNG export):
```bash
npm install -g puppeteer
```

Verify:
```bash
node -e "const p = require('puppeteer'); p.launch().then(b => { console.log('Puppeteer OK'); b.close(); })"
```

If global install fails (permissions issue), try local:
```bash
npm install puppeteer
```

---

### Step 6 — Airtable Base Setup

Ask: "Do you have an existing Airtable base for your music business ops, or do you need to create one?"

**Creating new:**
1. Go to https://airtable.com → create a new base
2. Name it (e.g., "Music Business Ops")
3. Read `setup/airtable-schema.json` and walk through creating each table: Roster, Releases, Shows, Tasks, Contacts, Learnings, Catalog, Campaigns
4. Ask for their Airtable base ID (starts with `app`) → store in `.agents/integrations-config.md`

**Using existing:**
1. Verify required tables exist: Roster, Releases, Shows, Tasks, Contacts, Learnings, Catalog, Campaigns
2. Note any missing tables and offer to help create them
3. Note field differences vs. `setup/airtable-schema.json`

**Test connection:**
Use the Airtable MCP to list bases. Confirm their base appears.

---

### Step 7 — Fill In Context Files

Walk the user through `.agents/music-business-context.md` by asking:

1. "What's the name of your company or operation?" (e.g., "XYZ Management", "independent artist")
2. "What's your role?" (manager, booking agent, label owner, independent artist, etc.)
3. "Who's on your roster?" (stage names and genres only)
4. "What are your priority territories?" (e.g., Mexico, US, LATAM)
5. "What are your top 3 goals for the next 90 days?"

Write answers into `.agents/music-business-context.md`, replacing placeholder text.

**Create first artist profile:**
Ask: "Want to create a profile for your first artist? It takes 2 minutes and unlocks all artist-specific skills."
If yes: ask stage name, genre, home market, brief bio → create `.agents/artists/[artist-name].md` from `templates/artist-profile-template.md`.

---

### Step 8 — Verification Summary

Output a final status table:

```
Setup Complete — Status Summary
════════════════════════════════════

ENVIRONMENT
✅ Node.js 20.x.x
✅ git
✅ Claude Code

LOCAL FILES
✅ .agents/ directory
✅ .agents/artists/
✅ assets/generated/
✅ .agents/music-business-context.md
✅ .agents/integrations-config.md
✅ .agents/chartmetric-config.md
✅ .gitignore covers .agents/ and assets/generated/

MCP SERVERS
✅ airtable — connected
✅ gcal — connected
✅ gmail — connected
⚠️  mcp-image — add Gemini key to enable
⏭️  figma — skipped
⏭️  replicate — skipped

TOOLS
✅ Puppeteer

AIRTABLE
✅ Base connected
✅ Required tables verified

ARTIST PROFILES
✅ 1 profile created

════════════════════════════════════
Ready. Try:
• "Plan a release for [artist]"
• "Research venues for a tour in [city]"
• "Check streaming stats for [artist]"
```

List anything still needed with the fix command.

---

## Re-Run Behavior

Running this skill again skips completed steps and only addresses gaps. Users can say "check my setup" for a quick status report without the full wizard.

Common re-run triggers:
- "Is Puppeteer installed?" → Run Step 1 Puppeteer check
- "How do I connect Airtable?" → Jump to Step 3 Airtable section
- "Add another artist profile" → Jump to Step 7 artist profile section
- "What MCP servers do I need?" → Show Step 3 table

---

## Output Format

Always use clear status indicators:
- ✅ Complete / connected / installed
- ❌ Missing / failed
- ⚠️  Partial / needs attention
- ⏭️  Skipped (optional)

Group output by category. Be conversational — explain what you're doing before doing it.

---

## Airtable Integration

This skill does not write operational data to Airtable during setup. It verifies the connection and helps configure the base structure.

---

## Related Skills

- **market-localization**: Load after setup to understand your priority territories
- **workflow-orchestrator**: Sequences full workflows once setup is complete
- **artist-profile**: Create detailed artist profiles after initial setup
- **data-refresh**: Run after setup to pull initial streaming data into Airtable
