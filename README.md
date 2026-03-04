# Music Business Skills

An open-source collection of AI agent skills for the music industry — built for Claude Code, Cursor, Codex, and any AI coding assistant.

Covers the full stack of independent music business operations: artist management, booking & touring, label services, distribution, catalog management, content & marketing, paid ads, fan community, data analysis, and workflow automation.

Modeled after [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills). Same architecture, same conventions, different domain.

---

## What This Is

A public repo of **SKILL.md files** — structured instructions that give AI agents specialized knowledge for running an independent music business.

Each skill tells the agent:
- What role to play
- What context to load (local files, Airtable)
- What framework to follow
- How to format the output
- Which other skills to use

**Public repo = frameworks and instructions only. No personal data, no API keys, no artist names.**

All personal/operational data lives locally in `.agents/` (gitignored) and in Airtable.

---

## Quick Start

```bash
# Clone the repo
git clone https://github.com/yourusername/musicbusinessskills.git
cd musicbusinessskills

# Open Claude Code here, then say:
# "Help me set up my music business skills environment"
```

See [setup/quickstart.md](setup/quickstart.md) for the 5-minute guide, or [setup/SETUP.md](setup/SETUP.md) for the full walkthrough.

---

## Skills

### Foundation Skills

| Skill | What It Does |
|-------|-------------|
| [environment-setup](skills/environment-setup/) | Interactive setup wizard — installs tools, configures MCP servers, creates local files |
| [market-localization](skills/market-localization/) | Territory-aware market intelligence for 9 regions (loads on demand) |
| [workflow-orchestrator](skills/workflow-orchestrator/) | Sequences multi-skill workflows for releases, tours, quarterly planning |

### Artist Management

| Skill | What It Does |
|-------|-------------|
| artist-profile | Create and maintain artist profiles |
| release-planning | Plan release timelines and coordinate teams |
| royalty-tracking | Track and reconcile royalty statements |
| contract-review | Review and flag key terms in music contracts |

### Booking & Touring

| Skill | What It Does |
|-------|-------------|
| venue-research | Research and evaluate venues for booking |
| tour-routing | Route tours efficiently by geography and logistics |
| show-advancing | Advance shows with venues and promoters |
| tour-budgeting | Build and manage tour budgets |
| tour-settlement | Settle shows and reconcile guarantees vs actuals |

### Strategy

| Skill | What It Does |
|-------|-------------|
| release-strategy | Develop go-to-market strategy for releases |
| playlist-pitching | Pitch to editorial and independent playlists |
| radio-promotion | Plan and execute radio promotion campaigns |

### Label & Distribution

| Skill | What It Does |
|-------|-------------|
| distribution-setup | Set up and manage distribution |
| metadata-management | Ensure metadata accuracy across platforms |
| rights-management | Track and manage rights, splits, and ownership |
| sync-licensing | Pursue and manage sync placements |
| label-services | Label operations (A&R, marketing, finance) |
| release-marketing | Execute release marketing campaigns |

### Catalog

| Skill | What It Does |
|-------|-------------|
| catalog-audit | Audit catalog for issues and opportunities |
| catalog-optimization | Optimize existing catalog performance |
| back-catalog-strategy | Develop strategy for back catalog monetization |
| sample-clearance | Navigate sample clearance process |

### Content & Visual Assets

| Skill | What It Does |
|-------|-------------|
| social-content | Create social media content for artists |
| content-calendar | Plan and schedule content across platforms |
| visual-identity | Develop and maintain artist visual identity |
| press-kit | Create and update electronic press kits |
| social-asset-gen | Generate static social media assets at all platform sizes |

### Paid Ads

| Skill | What It Does |
|-------|-------------|
| paid-ads-music | Plan and manage paid advertising for music |
| ad-creative-music | Create ad creative for music campaigns |
| campaign-analytics | Analyze and optimize campaign performance |

### Community & Analytics

| Skill | What It Does |
|-------|-------------|
| fan-engagement | Strategies for fan engagement and retention |
| community-building | Build and manage fan communities |
| email-marketing | Email marketing for artists and labels |
| merch-strategy | Plan and execute merch strategy |
| streaming-analytics | Deep streaming data analysis |

### Data & Automation

| Skill | What It Does |
|-------|-------------|
| data-refresh | Automated data pulling and Airtable syncing |
| chartmetric-queries | Chartmetric API query patterns and analysis |
| audience-insights | Analyze audience demographics and behavior |
| competitive-analysis | Competitive benchmarking and market positioning |
| airtable-sync | Keep Airtable in sync with external sources |
| release-checklist | Automated release checklists with gates |
| reporting-automation | Automated reporting and dashboards |
| multi-artist-ops | Manage operations across multiple artists |

---

## Architecture

```
musicbusinessskills/                    ← PUBLIC REPO
├── CLAUDE.md                           ← Dev guide for Claude Code
├── AGENTS.md                           ← Agent Skills spec metadata
├── README.md                           ← This file
├── VERSIONS.md                         ← Skill version tracking
├── LICENSE                             ← MIT
├── skills/                             ← All skills
│   └── skill-name/
│       ├── SKILL.md                    ← Core instructions (<500 lines)
│       └── refs/                       ← Reference files (loaded on demand)
├── templates/                          ← Local config templates (copy to .agents/)
├── setup/                              ← Setup guides and Airtable schema
└── tools/                              ← Integration docs
    ├── REGISTRY.md
    └── integrations/
```

### Local Directory (gitignored, never committed)

```
.agents/
├── music-business-context.md          ← Your business context
├── integrations-config.md             ← API keys and endpoints
├── chartmetric-config.md              ← Chartmetric settings
└── artists/
    └── artist-name.md                 ← Per-artist profiles with real data
```

---

## Integration Stack

| Tool | Purpose | MCP Available |
|------|---------|---------------|
| Airtable | Operational database | Yes |
| Google Calendar | Show dates, release dates, deadlines | Yes |
| Google Drive | Documents, contracts, press kits | Yes |
| Gmail | Communications and outreach | Yes |
| Chartmetric API | Streaming data and audience insights | No (REST API) |
| Spotify API | Catalog data and playlist positions | No (REST API) |
| mcp-image (Nano Banana) | AI image generation via Gemini | Yes (MCP) |
| Puppeteer | HTML→PNG social asset export | No (npm library) |
| Figma MCP | Read design context from Figma | Yes (MCP) |
| Replicate MCP | Alternative AI image generation | Yes (MCP) |

---

## Key Principles

1. **Skills are instructions, not data.** SKILL.md tells the agent what to do. Data lives in `.agents/` and Airtable.
2. **Load on demand.** Core instructions in SKILL.md, details in `refs/`. Only load what's needed.
3. **Territory-aware by default.** Every skill that touches a market loads the relevant localization ref.
4. **Airtable is the source of truth** for operational data.
5. **No personal data in the public repo.** Ever.
6. **Under 500 lines per SKILL.md.** Extract detail to `refs/`.

---

## Contributing

1. Fork the repo
2. Create your skill following the SKILL.md format in [CLAUDE.md](CLAUDE.md)
3. Add your skill to [AGENTS.md](AGENTS.md) and [VERSIONS.md](VERSIONS.md)
4. Open a PR

Commit conventions:
- `feat: add skill-name skill`
- `fix: improve clarity in skill-name`
- `docs: update README`
- `ref: add region.md to market-localization`

---

## License

MIT — see [LICENSE](LICENSE)
