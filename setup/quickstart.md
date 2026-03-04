# Quick Start — 5 Minutes to First Skill

Get up and running with musicbusinessskills in 5 minutes.

---

## Prerequisites

- [Claude Code](https://claude.ai/claude-code) installed
- [Node.js 20+](https://nodejs.org) installed
- An Airtable account (free tier works)

---

## Step 1: Clone & Open (30 seconds)

```bash
git clone https://github.com/yourusername/musicbusinessskills.git
cd musicbusinessskills
claude  # opens Claude Code in this directory
```

---

## Step 2: Run the Setup Wizard (3 minutes)

In Claude Code, type:

```
Help me set up my music business skills environment
```

The `environment-setup` skill will walk you through:
- Creating your `.agents/` local directory
- Installing required MCP servers
- Configuring your Airtable connection
- Setting up your music business context file
- Creating your first artist profile

---

## Step 3: Use Your First Skill (1 minute)

Once setup is complete, try any of these:

**Plan a release:**
```
Plan a release for [Artist Name] dropping on [date]
```

**Research venues:**
```
Research venues for a show in [city] for [artist] with a 500-cap draw
```

**Check streaming performance:**
```
Pull the latest streaming data for [artist] and give me a summary
```

**Start quarterly planning:**
```
Run a quarterly planning session for my roster
```

---

## What Each Skill Needs

| Skill | Requires |
|-------|---------|
| environment-setup | Nothing — it sets everything up |
| market-localization | Nothing — loads on demand |
| workflow-orchestrator | Airtable + artist profile |
| release-planning | Airtable + artist profile |
| streaming-analytics | Spotify for Artists claimed + optionally Chartmetric |
| tour-routing | Streaming data (to know where to tour) |
| social-asset-gen | mcp-image MCP + Puppeteer |

---

## Full Setup

For the complete setup including all MCP servers, API keys, and Airtable schema configuration, see [SETUP.md](SETUP.md).

---

## Need Help?

Open Claude Code in this directory and say: **"Check my setup"**

The environment-setup skill will diagnose your current state and tell you exactly what's missing.
