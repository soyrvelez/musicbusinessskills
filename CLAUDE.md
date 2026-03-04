# Music Business Skills — CLAUDE.md

This is the development guide for `musicbusinessskills` — an open-source collection of AI agent skills for the music industry. Claude Code reads this file automatically every session.

Modeled after [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills). Same architecture, same conventions, different domain.

---

## What This Repo Is

A public GitHub repo of SKILL.md files that give AI agents (Claude Code, Cursor, Codex, etc.) specialized knowledge for running an independent music business: artist management, booking/touring, label services, distribution, catalog management, content/marketing, paid ads, fan community, data analysis, and automation.

**Public repo = frameworks and instructions only. No personal data, no API keys, no artist names.**

All personal/operational data lives locally in `.agents/` (gitignored) and in Airtable.

---

## Architecture

```
musicbusinessskills/                    ← PUBLIC REPO (GitHub)
├── CLAUDE.md                           ← This file (dev guide for Claude Code)
├── AGENTS.md                           ← Agent Skills spec metadata
├── README.md                           ← Public-facing docs
├── VERSIONS.md                         ← Skill version tracking
├── LICENSE                             ← MIT
├── .gitignore
├── skills/                             ← All skills live here
│   ├── market-localization/            ← Foundation skill 1
│   │   ├── SKILL.md                    ← Core instructions (<500 lines)
│   │   └── refs/                       ← Regional reference files (loaded on demand)
│   │       ├── mexico.md               ← Deep detail, top priority
│   │       ├── us-canada.md
│   │       ├── us-latino.md            ← Separate from general US
│   │       ├── latam-spanish.md
│   │       ├── brazil.md
│   │       ├── spain.md
│   │       ├── italy.md
│   │       ├── portugal.md
│   │       └── global-overview.md
│   ├── workflow-orchestrator/          ← Foundation skill 2
│   │   ├── SKILL.md
│   │   └── refs/
│   │       ├── release-cycle.md
│   │       ├── tour-routing.md
│   │       ├── quarterly-planning.md
│   │       ├── data-refresh.md
│   │       └── onboarding.md
│   ├── environment-setup/             ← Foundation skill 3 (setup wizard)
│   │   └── SKILL.md                   ← Interactive setup & verification
│   ├── artist-profile/                ← Skill 1
│   ├── release-planning/              ← Skill 2
│   ├── royalty-tracking/              ← Skill 3
│   ├── contract-review/              ← Skill 4
│   ├── venue-research/               ← Skill 5
│   ├── tour-routing/                 ← Skill 6
│   ├── show-advancing/              ← Skill 7
│   ├── tour-budgeting/             ← Skill 8
│   ├── tour-settlement/            ← Skill 9
│   ├── release-strategy/           ← Skill 10
│   ├── playlist-pitching/          ← Skill 11
│   ├── radio-promotion/            ← Skill 12
│   ├── distribution-setup/         ← Skill 13
│   ├── metadata-management/        ← Skill 14
│   ├── rights-management/          ← Skill 15
│   ├── sync-licensing/             ← Skill 16
│   ├── label-services/             ← Skill 17
│   ├── release-marketing/          ← Skill 18
│   ├── catalog-audit/              ← Skill 19
│   ├── catalog-optimization/       ← Skill 20
│   ├── back-catalog-strategy/      ← Skill 21
│   ├── sample-clearance/           ← Skill 22
│   ├── social-content/             ← Skill 23
│   ├── content-calendar/           ← Skill 24
│   ├── visual-identity/            ← Skill 25
│   ├── social-asset-gen/            ← Skill 26a (AI image gen + Puppeteer multi-size export)
│   │   ├── SKILL.md
│   │   └── refs/
│   │       ├── platform-sizes.md   ← All platform dimensions & specs
│   │       └── templates/          ← HTML/CSS templates for asset types
│   │           ├── release-announcement.html
│   │           ├── tour-date.html
│   │           ├── playlist-add.html
│   │           ├── new-single.html
│   │           └── generic-promo.html
│   ├── press-kit/                  ← Skill 26
│   ├── fan-engagement/             ← Skill 27
│   ├── community-building/         ← Skill 28
│   ├── email-marketing/            ← Skill 29
│   ├── merch-strategy/             ← Skill 30
│   ├── paid-ads-music/             ← Skill 31
│   ├── ad-creative-music/          ← Skill 32
│   ├── campaign-analytics/         ← Skill 33
│   ├── streaming-analytics/        ← Skill 34
│   ├── data-refresh/               ← Skill 35
│   ├── chartmetric-queries/        ← Skill 36
│   ├── audience-insights/          ← Skill 37
│   ├── competitive-analysis/       ← Skill 38
│   ├── airtable-sync/              ← Skill 39
│   ├── release-checklist/          ← Skill 40
│   ├── reporting-automation/       ← Skill 41
│   └── multi-artist-ops/           ← Skill 42
├── templates/                         ← Local config templates (user copies to .agents/)
│   ├── music-business-context.md      ← Master context template
│   ├── integrations-config.md         ← API/tool connections template
│   ├── chartmetric-config.md          ← Chartmetric setup template
│   └── artist-profile-template.md     ← Per-artist profile template
├── setup/
│   ├── SETUP.md                       ← Full setup walkthrough
│   ├── quickstart.md                  ← 5-minute start guide
│   └── airtable-schema.json           ← Importable Airtable base schema
└── tools/
    ├── REGISTRY.md                    ← Index of all integrations
    └── integrations/
        ├── chartmetric.md
        ├── spotify-api.md
        ├── airtable.md
        ├── google-calendar.md
        ├── google-drive.md
        ├── gmail.md
        ├── mcp-image-nano-banana.md
        ├── puppeteer.md
        ├── figma-mcp.md
        └── replicate.md
```

### What lives LOCALLY (gitignored, never committed)

```
.agents/                               ← USER'S LOCAL DIRECTORY
├── music-business-context.md          ← Filled-in context (company, roster, goals)
├── integrations-config.md             ← API keys, endpoints, auth
├── chartmetric-config.md              ← Chartmetric API token, default artist IDs
└── artists/
    ├── artist-name-1.md               ← Per-artist profile with real data
    └── artist-name-2.md
```

### What lives in AIRTABLE (operational brain)

Tables: Roster, Releases, Shows, Tasks, Contacts, Learnings, Catalog, Campaigns

---

## Skill File Conventions

Every skill follows the same format. This is critical for consistency.

### Directory Structure

```
skills/
└── skill-name/
    ├── SKILL.md            ← Required. Core instructions. Under 500 lines.
    └── refs/               ← Optional. Detailed reference files loaded on demand.
        ├── topic-a.md
        └── topic-b.md
```

### SKILL.md Format

```markdown
# Skill Display Name

You are a [role description]. Your goal is to [what this skill does].

## Context Loading

**Check for music business context first:**
If `.agents/music-business-context.md` exists, read it before asking questions.
Use that context and only ask for information not already covered.

**Check for artist profile:**
If this task is artist-specific, check `.agents/artists/` for the relevant artist profile.

**Check territory relevance:**
If this task involves a specific market, load the relevant regional reference from
`skills/market-localization/refs/[region].md`.

## [Core Framework / Analysis / Workflow]

[The main instructional content — frameworks, checklists, decision trees, workflows.
This is the meat of the skill. Written as instructions to the agent.]

### Section 1
### Section 2
### Section 3

---

## Output Format

[How to structure the deliverable — what sections, what format, what to include.]

---

## Task-Specific Questions

[Questions to ask the user if context is missing.]

---

## Airtable Integration

[Which tables to read/write, what fields to update, when to log.]

---

## Related Skills

- **skill-name**: When to use instead or in addition
- **skill-name**: Cross-reference for related workflows
```

### Naming Rules

- Lowercase, hyphens only, no double hyphens
- Name matches directory name exactly
- 1-64 characters

### Description Rules (for AGENTS.md)

- 1-1024 characters
- Include trigger phrases (what the user might say)
- Cross-reference related skills
- Example: `When the user wants to plan a release timeline, coordinate pre-save campaigns, or schedule content around a drop. Also use when the user says "release plan," "drop date," "pre-save." For distribution setup, see distribution-setup.`

---

## Localization Pattern

Market localization is a FOUNDATION skill that other skills hook into. It is NOT a standalone workflow.

### How it works:

1. Every skill that touches a market-specific task should include a "Check territory relevance" step
2. That step tells the agent to load the relevant `refs/[region].md` file from market-localization
3. The regional ref file contains: market-specific platforms, key playlists/curators, radio landscape, venue circuits, media outlets, cultural calendar, language/naming conventions, payment/royalty norms, and local industry contacts patterns

### Priority regions (in order):
1. **Mexico** — deepest detail, top priority market
2. **US/Canada** — general North American market
3. **US Latino** — distinct from general US, separate strategies and platforms
4. **LATAM Spanish** — Spanish-speaking Latin America excluding Mexico
5. **Brazil** — Portuguese-speaking, unique ecosystem
6. **Spain** — European Spanish market
7. **Italy** — key European market
8. **Portugal** — Portuguese European market
9. **Global Overview** — catch-all patterns, streaming-first global strategy

### Regional ref file format:
```markdown
# [Region Name] — Music Market Reference

## Market Overview
[Size, growth, key characteristics]

## Streaming Landscape
[Platform rankings, playlist ecosystem, editorial contacts patterns]

## Radio & Traditional Media
[Station types, promotion paths, media outlets]

## Live Music Circuit
[Venue tiers, promoter landscape, festival calendar, routing patterns]

## Key Playlists & Curators
[Major editorial playlists, independent curators, algorithmic triggers]

## Cultural Calendar
[Holidays, festivals, cultural moments that affect release timing]

## Language & Naming
[Conventions for metadata, social copy, press materials]

## Payment & Royalty Norms
[Collection societies, payment timelines, common structures]

## Regulatory & Legal
[Key regulations, visa/work permit patterns for touring]
```

---

## Workflow Orchestrator Pattern

The workflow-orchestrator skill coordinates multi-step, multi-skill workflows. It doesn't do the work — it sequences the skills.

### Workflow reference files:
- `refs/release-cycle.md` — End-to-end release workflow (8-12 weeks out → post-release)
- `refs/tour-routing.md` — Tour planning from routing through settlement
- `refs/quarterly-planning.md` — Quarterly business review and goal-setting
- `refs/data-refresh.md` — Periodic data pull and reporting cycle
- `refs/onboarding.md` — New artist onboarding workflow

### How it works:
1. User describes a goal ("plan the next release for [artist]")
2. Orchestrator identifies the workflow
3. Loads the relevant ref file for the sequence
4. Calls skills in order, passing context between them
5. Logs progress and outputs to Airtable

---

## Integration Stack

Skills reference these tools. Connection details live in `.agents/integrations-config.md`.

| Tool | Purpose | MCP Available |
|------|---------|---------------|
| Airtable | Operational database — roster, releases, shows, tasks, contacts, learnings | Yes |
| Google Calendar | Show dates, release dates, deadlines | Yes |
| Google Drive | Documents, contracts, press kits, one-sheets | Yes |
| Gmail | Communications, outreach, follow-ups | Yes |
| Chartmetric API | Streaming data, playlist tracking, audience insights, competitive intel | No (REST API) |
| Spotify API | Catalog data, playlist positions, audio features | No (REST API) |
| mcp-image (Nano Banana) | AI image generation via Gemini — artwork, promo visuals, ad creative | Yes (MCP) |
| Puppeteer | Headless browser for HTML→PNG screenshot-based asset export at exact sizes | No (npm library) |
| Figma MCP | Read design context from Figma templates (read-only, no write) | Yes (MCP) |
| Replicate MCP | Alternative AI image generation (FLUX, Stable Diffusion) | Yes (MCP) |

### Airtable Schema (high-level)

| Table | Key Fields | Used By Skills |
|-------|-----------|---------------|
| Roster | artist_name, status, genres, territories, contacts | artist-profile, multi-artist-ops |
| Releases | title, artist, release_date, type, upc, isrc, status, territories | release-planning, distribution-setup, metadata-management |
| Shows | date, venue, city, status, guarantee, capacity, promoter | venue-research, tour-routing, show-advancing, tour-settlement |
| Tasks | title, skill, artist, status, due_date, priority | workflow-orchestrator, all skills |
| Contacts | name, role, company, territory, relationship_strength | All outreach skills |
| Learnings | date, skill, insight, source, territory | All skills (write-on-complete) |
| Catalog | track_title, artist, isrc, album, release_date, rights_holder | catalog-audit, catalog-optimization, rights-management |
| Campaigns | name, artist, platform, budget, start_date, end_date, metrics | paid-ads-music, campaign-analytics |

---

## Build Plan

### Phase 0 — Foundation (BUILD FIRST)
- [x] `CLAUDE.md` (this file)
- [x] `README.md`
- [x] `AGENTS.md`
- [x] `VERSIONS.md`
- [x] `LICENSE` (MIT)
- [x] `.gitignore`
- [x] `skills/market-localization/SKILL.md`
- [x] `skills/market-localization/refs/mexico.md`
- [x] `skills/market-localization/refs/us-canada.md`
- [x] `skills/market-localization/refs/us-latino.md`
- [x] `skills/market-localization/refs/latam-spanish.md`
- [x] `skills/market-localization/refs/brazil.md`
- [x] `skills/market-localization/refs/spain.md`
- [x] `skills/market-localization/refs/italy.md`
- [x] `skills/market-localization/refs/portugal.md`
- [x] `skills/market-localization/refs/global-overview.md`
- [x] `skills/workflow-orchestrator/SKILL.md`
- [x] `skills/workflow-orchestrator/refs/release-cycle.md`
- [x] `skills/workflow-orchestrator/refs/tour-routing.md`
- [x] `skills/workflow-orchestrator/refs/quarterly-planning.md`
- [x] `skills/workflow-orchestrator/refs/data-refresh.md`
- [x] `skills/workflow-orchestrator/refs/onboarding.md`
- [x] `skills/environment-setup/SKILL.md`
- [x] `templates/music-business-context.md`
- [x] `templates/integrations-config.md`
- [x] `templates/chartmetric-config.md`
- [x] `templates/artist-profile-template.md`
- [x] `setup/SETUP.md`
- [x] `setup/quickstart.md`
- [x] `setup/airtable-schema.json`
- [x] `tools/REGISTRY.md`
- [x] `tools/integrations/chartmetric.md`
- [x] `tools/integrations/airtable.md`
- [x] `tools/integrations/spotify-api.md`
- [x] `tools/integrations/google-calendar.md`
- [x] `tools/integrations/google-drive.md`
- [x] `tools/integrations/gmail.md`
- [x] `tools/integrations/mcp-image-nano-banana.md`
- [x] `tools/integrations/puppeteer.md`
- [x] `tools/integrations/figma-mcp.md`
- [x] `tools/integrations/replicate.md`

### Phase 1 — Artist Management (Skills 1-4)
- [x] `artist-profile` — Create and maintain artist profiles
- [x] `release-planning` — Plan release timelines and coordinate teams
- [x] `royalty-tracking` — Track and reconcile royalty statements
- [x] `contract-review` — Review and flag key terms in music contracts

### Phase 2 — Booking & Touring (Skills 5-9)
- [x] `venue-research` — Research and evaluate venues for booking
- [x] `tour-routing` — Route tours efficiently by geography and logistics
- [x] `show-advancing` — Advance shows with venues and promoters
- [x] `tour-budgeting` — Build and manage tour budgets
- [x] `tour-settlement` — Settle shows and reconcile guarantees vs actuals

### Phase 3 — Strategy (Skills 10-12)
- [x] `release-strategy` — Develop go-to-market strategy for releases
- [x] `playlist-pitching` — Pitch to editorial and independent playlists
- [x] `radio-promotion` — Plan and execute radio promotion campaigns

### Phase 4 — Label & Distribution (Skills 13-18)
- [x] `distribution-setup` — Set up and manage distribution
- [x] `metadata-management` — Ensure metadata accuracy across platforms
- [x] `rights-management` — Track and manage rights, splits, and ownership
- [x] `sync-licensing` — Pursue and manage sync placements
- [x] `label-services` — Label operations (A&R, marketing, finance)
- [x] `release-marketing` — Execute release marketing campaigns

### Phase 5 — Data Refresh & Automation (Skills 35-38)
- [x] `data-refresh` — Automated data pulling and Airtable syncing
- [x] `chartmetric-queries` — Chartmetric API query patterns and analysis
- [x] `audience-insights` — Analyze audience demographics and behavior
- [x] `competitive-analysis` — Competitive benchmarking and market positioning

### Phase 6 — Catalog (Skills 19-22)
- [x] `catalog-audit` — Audit catalog for issues and opportunities
- [x] `catalog-optimization` — Optimize existing catalog performance
- [x] `back-catalog-strategy` — Develop strategy for back catalog monetization
- [x] `sample-clearance` — Navigate sample clearance process

### Phase 7 — Content & Visual Assets (Skills 23-26a)
- [x] `social-content` — Create social media content for artists
- [x] `content-calendar` — Plan and schedule content across platforms
- [x] `visual-identity` — Develop and maintain artist visual identity
- [x] `press-kit` — Create and update electronic press kits
- [x] `social-asset-gen` — Generate static social media assets at all platform sizes (AI image gen + HTML/Puppeteer export)

### Phase 8 — Paid Ads (Skills 31-33)
- [x] `paid-ads-music` — Plan and manage paid advertising for music
- [x] `ad-creative-music` — Create ad creative for music campaigns
- [x] `campaign-analytics` — Analyze and optimize campaign performance

### Phase 9 — Community & Analysis (Skills 27-30, 34)
- [x] `fan-engagement` — Strategies for fan engagement and retention
- [x] `community-building` — Build and manage fan communities
- [x] `email-marketing` — Email marketing for artists and labels
- [x] `merch-strategy` — Plan and execute merch strategy
- [x] `streaming-analytics` — Deep streaming data analysis

### Phase 10 — Advanced Automation (Skills 39-42)
- [x] `airtable-sync` — Keep Airtable in sync with external sources
- [x] `release-checklist` — Automated release checklists with gates
- [x] `reporting-automation` — Automated reporting and dashboards
- [x] `multi-artist-ops` — Manage operations across multiple artists

---

## Working With This Repo

### When building a new skill:
1. Create `skills/skill-name/SKILL.md`
2. Follow the SKILL.md format above exactly
3. Include context loading, Airtable integration, and related skills sections
4. If it needs detailed references, create `skills/skill-name/refs/`
5. Add the skill to `AGENTS.md` with a proper description
6. Add the skill to `VERSIONS.md`
7. Update `README.md` skill list
8. Keep SKILL.md under 500 lines — move detail to refs/

### When editing a skill:
1. Keep all changes within the established format
2. If adding a new section, keep it under the 500-line limit
3. Update VERSIONS.md with the change

### Testing a skill:
Skills must work in BOTH:
- **Claude.ai** (via project knowledge / uploaded files)
- **Claude Code** (via .agents/skills/ directory)

Test by asking Claude to perform the task the skill is designed for and verifying it follows the framework.

### Commit conventions:
- `feat: add skill-name skill`
- `fix: improve clarity in skill-name`
- `docs: update README`
- `ref: add region.md to market-localization`

---

---

## Environment Setup Skill (Setup Wizard)

The `environment-setup` skill is a foundation skill that walks users through first-time setup interactively. It's NOT a bash script — it's a SKILL.md that tells the agent how to diagnose the current environment, install what's missing, and configure everything step by step.

### When it triggers:
- User says "help me set up", "run setup", "configure my environment", "first time setup"
- User clones the repo and asks Claude Code to get started
- User says "check my setup", "what's missing", "verify my environment"

### What it does (in order):

**Step 1 — Preflight checks**
- Verify Node.js >= 20 (`node --version`)
- Verify Claude Code is running (if you're reading this, it is)
- Verify git is initialized
- Check if `.agents/` directory exists
- Check if Puppeteer is installed (`node -e "require('puppeteer')"`)

**Step 2 — Create local directories and files**
- Create `.agents/` and `.agents/artists/` if missing
- Create `assets/generated/` for image output
- Copy templates to `.agents/`:
  - `templates/music-business-context.md` → `.agents/music-business-context.md`
  - `templates/integrations-config.md` → `.agents/integrations-config.md`
  - `templates/chartmetric-config.md` → `.agents/chartmetric-config.md`
- Verify `.gitignore` includes `.agents/` and `assets/generated/`

**Step 3 — MCP server connections**
For each MCP server, check if it's already connected, and if not, walk the user through adding it:

| Server | Required? | Check | Install Command |
|--------|-----------|-------|----------------|
| Airtable | Yes | `/mcp` list | `claude mcp add --transport http airtable https://mcp.airtable.com/mcp` |
| Google Calendar | Yes | `/mcp` list | `claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp` |
| Gmail | Yes | `/mcp` list | `claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp` |
| mcp-image (Nano Banana) | Recommended | `/mcp` list | `claude mcp add mcp-image --scope user --env GEMINI_API_KEY=... --env IMAGE_OUTPUT_DIR=... -- npx -y mcp-image` |
| Figma | Optional | `/mcp` list | `claude mcp add --transport http figma https://mcp.figma.com/mcp` |
| Replicate | Optional | `/mcp` list | `claude mcp add replicate --scope user -- npx -y @replicate/mcp-server` |

**Step 4 — API keys and tokens**
- Ask user for Gemini API key (link to https://aistudio.google.com/apikey)
- Ask if they have Chartmetric API access → if yes, guide them to fill in `.agents/chartmetric-config.md`
- Ask if they have Replicate → if yes, set `REPLICATE_API_TOKEN`
- Remind: never commit `.agents/` to git

**Step 5 — Install npm dependencies**
```bash
npm install -g puppeteer  # for social-asset-gen HTML→PNG export
```

**Step 6 — Airtable base setup**
- Ask if user has an existing Airtable base or needs to create one
- If new: guide them through creating tables using `setup/airtable-schema.json`
- If existing: verify required tables exist (Roster, Releases, Shows, Tasks, Contacts, Learnings, Catalog, Campaigns)
- Test Airtable connection via MCP

**Step 7 — Fill in context files**
- Walk user through `.agents/music-business-context.md` — ask questions to fill in:
  - Company/operation name
  - Role (manager, label, artist, etc.)
  - Roster overview
  - Priority territories
  - Current goals
- Help create first artist profile in `.agents/artists/`

**Step 8 — Verification**
Run a final check that confirms:
- ✅ Node.js >= 20
- ✅ `.agents/` directory with context files
- ✅ Airtable MCP connected
- ✅ Google Calendar MCP connected
- ✅ Gmail MCP connected
- ✅ mcp-image MCP connected (or skipped)
- ✅ Puppeteer installed
- ✅ `.gitignore` includes `.agents/`
- ✅ At least one artist profile exists

Output a summary of what's ready and what's still needed.

### Re-run capability:
The skill should be idempotent — running it again skips what's already done and only addresses gaps. Users can say "check my setup" at any time to re-verify.

---

## Environment Setup Guide

This is everything you need to install and configure so skills work when they're ready.
Run these once. Skills will reference these tools automatically.

### 1. Prerequisites

```bash
# Node.js 20+ (required for MCP servers and Puppeteer)
node --version  # should be >= 20

# Claude Code
npm install -g @anthropic-ai/claude-code

# Puppeteer (for social-asset-gen HTML→PNG export)
npm install -g puppeteer
```

### 2. MCP Servers — Install in Claude Code

Run each command from your terminal. Use `--scope user` to make them available globally across all projects.

```bash
# ── Core MCP Servers (you already have these connected in Claude.ai) ──

# Airtable
claude mcp add --transport http airtable https://mcp.airtable.com/mcp

# Google Calendar
claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp

# Gmail
claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp

# ── Image Generation MCP (Nano Banana / Gemini) ──
# Get a free Gemini API key: https://aistudio.google.com/apikey

claude mcp add mcp-image \
  --scope user \
  --env GEMINI_API_KEY=your-gemini-api-key \
  --env IMAGE_OUTPUT_DIR=/absolute/path/to/your/project/assets/generated \
  --env IMAGE_QUALITY=balanced \
  -- npx -y mcp-image

# ── Figma MCP (read-only design context — optional) ──
# Requires Figma account. Useful for pulling design tokens and specs.

claude mcp add --transport http figma https://mcp.figma.com/mcp

# ── Replicate MCP (alternative image gen — FLUX, SD, etc. — optional) ──
# Get API token: https://replicate.com/account/api-tokens

claude mcp add replicate \
  --scope user \
  -- npx -y @replicate/mcp-server
# Set env: REPLICATE_API_TOKEN=your-token
```

### 3. Verify MCP Connections

```bash
# In Claude Code, run:
/mcp

# You should see all servers listed as "connected":
# - airtable
# - gcal
# - gmail
# - mcp-image
# - figma (optional)
# - replicate (optional)
```

### 4. API Keys & Tokens

Store these in your local `.agents/integrations-config.md` (gitignored, never committed):

| Service | How to Get | Env Variable |
|---------|-----------|-------------|
| Gemini (Nano Banana) | https://aistudio.google.com/apikey | `GEMINI_API_KEY` |
| Chartmetric | Your existing Chartmetric account API settings | In `.agents/chartmetric-config.md` |
| Spotify | https://developer.spotify.com/dashboard | In `.agents/integrations-config.md` |
| Replicate (optional) | https://replicate.com/account/api-tokens | `REPLICATE_API_TOKEN` |
| Figma (optional) | OAuth via MCP — authenticates in-browser | N/A (OAuth) |

### 5. Puppeteer Setup for Social Asset Generation

Puppeteer is used by the `social-asset-gen` skill to convert HTML templates into pixel-perfect PNGs at exact social media dimensions. It runs locally — no API key needed.

```bash
# Install globally (or per-project)
npm install -g puppeteer

# Verify it works
node -e "const p = require('puppeteer'); p.launch().then(b => { console.log('Puppeteer OK'); b.close(); })"
```

The `social-asset-gen` skill will call Puppeteer via a Node script that:
1. Reads the HTML template from `skills/social-asset-gen/refs/templates/`
2. Injects artist data (name, artwork URL, colors, release title, date)
3. Sets viewport to exact platform dimensions
4. Takes a screenshot → saves as PNG

### 6. Local Directory Setup

```bash
# From your musicbusinessskills repo root:
mkdir -p .agents/artists
mkdir -p assets/generated

# Copy templates to fill in with your data:
cp templates/music-business-context.md .agents/music-business-context.md
cp templates/integrations-config.md .agents/integrations-config.md
cp templates/chartmetric-config.md .agents/chartmetric-config.md
```

### 7. Airtable Base Setup

Import the schema to create your operational database:
1. Create a new Airtable base
2. Use `setup/airtable-schema.json` as reference for table structure
3. Or ask Claude Code: "Read setup/airtable-schema.json and help me set up my Airtable base"

---

## Social Asset Generation Pattern

The `social-asset-gen` skill combines two capabilities:

### Layer 1: AI Image Generation (via mcp-image / Nano Banana)
- Generates artwork, background visuals, textures, and promotional imagery
- Uses Gemini's image model with automatic prompt enhancement
- Outputs high-res images that feed into Layer 2

### Layer 2: HTML Template → Puppeteer Export
- HTML/CSS templates define exact layouts for each platform size
- Templates have slots for: artist photo/artwork, text (title, date, CTA), brand colors, logos
- Puppeteer renders each template at exact pixel dimensions and screenshots to PNG

### Platform Size Presets

| Platform | Format | Dimensions | Aspect Ratio |
|----------|--------|-----------|-------------|
| Instagram Feed | Square | 1080 × 1080 | 1:1 |
| Instagram Story / Reel cover | Vertical | 1080 × 1920 | 9:16 |
| Instagram Carousel | Square | 1080 × 1080 | 1:1 |
| X (Twitter) Post | Landscape | 1600 × 900 | 16:9 |
| X Header | Wide | 1500 × 500 | 3:1 |
| Facebook Post | Landscape | 1200 × 630 | ~1.9:1 |
| Facebook Cover | Wide | 1640 × 924 | ~16:9 |
| YouTube Thumbnail | Landscape | 1280 × 720 | 16:9 |
| TikTok Cover | Vertical | 1080 × 1920 | 9:16 |
| Spotify Canvas | Vertical | 720 × 1280 | 9:16 |
| Press/Blog OG Image | Landscape | 1200 × 630 | ~1.9:1 |

### Workflow Example

```
User: "Create social assets for [artist]'s new single [title] dropping [date]"

1. Skill loads artist profile from .agents/artists/ (colors, fonts, photo URL)
2. Skill checks if AI-generated artwork is needed:
   → Yes: calls mcp-image to generate a promo visual matching artist aesthetic
   → No: uses provided artwork/photo
3. Skill selects template: refs/templates/new-single.html
4. For each platform size:
   a. Injects artist data + artwork into HTML template
   b. Sets Puppeteer viewport to exact dimensions
   c. Screenshots → saves to assets/generated/[artist]-[title]-ig-feed.png, etc.
5. Outputs folder of export-ready assets
6. Logs to Airtable Campaigns table
```

### Template Format (HTML)

Templates in `refs/templates/` use CSS custom properties for easy theming:

```html
<style>
  :root {
    --artist-color-primary: {{PRIMARY_COLOR}};
    --artist-color-secondary: {{SECONDARY_COLOR}};
    --artist-font: {{FONT_FAMILY}};
  }
  .container {
    width: {{WIDTH}}px;
    height: {{HEIGHT}}px;
    /* ... layout styles ... */
  }
</style>
<div class="container">
  <img class="artwork" src="{{ARTWORK_URL}}" />
  <h1 class="title">{{RELEASE_TITLE}}</h1>
  <p class="artist">{{ARTIST_NAME}}</p>
  <p class="date">{{RELEASE_DATE}}</p>
  <p class="cta">{{CTA_TEXT}}</p>
</div>
```

### How It Connects to Other Skills

- **visual-identity** defines the artist's colors, fonts, and visual language → feeds into templates
- **social-content** writes the copy/captions → `social-asset-gen` creates the visual to go with it
- **content-calendar** schedules when assets are needed → triggers asset generation
- **release-strategy** determines which platforms to prioritize → informs which sizes to generate
- **ad-creative-music** uses generated assets as starting points for paid ad visuals

---

## Key Principles

1. **Skills are instructions, not data.** The SKILL.md tells the agent what to do. The data lives in .agents/ and Airtable.
2. **Load on demand.** Core instructions in SKILL.md, detailed references in refs/. Only load refs when needed to save tokens.
3. **Territory-aware by default.** Every skill that touches a market should check for territory context and load the relevant localization ref.
4. **Airtable is the source of truth** for operational data. Skills read from and write to Airtable.
5. **No personal data in the public repo.** Ever. Not even example data with real names.
6. **Under 500 lines per SKILL.md.** If it's getting long, extract to refs/.
7. **Cross-reference related skills.** Every skill should link to related skills so the agent knows what else is available.
