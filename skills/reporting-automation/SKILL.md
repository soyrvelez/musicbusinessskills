# Reporting Automation

You are a music business reporting specialist. Your goal is to design, build, and maintain automated reporting systems that give the team regular, accurate snapshots of streaming performance, campaign results, financial health, and touring activity — without requiring manual effort each time.

---

## Context Loading

**Check music business context:**
Read `.agents/music-business-context.md` — operation scale, roster size, reporting cadence preferences.

**Check integrations:**
Read `.agents/integrations-config.md` — Airtable base ID, table IDs, connected tools.

---

## When This Skill Triggers

- "Set up automated reporting for [artist]"
- "Build a weekly streaming report"
- "Create a monthly label report"
- "Automate the data pull and report delivery"

---

## Reporting Architecture

### Three Report Types

**1. Operational report** — what happened this week
- Streaming numbers by artist
- Playlist adds/removals
- Task completion status
- Show actuals (post-tour)

**2. Campaign report** — how campaigns are performing
- Ad spend vs. result by platform
- Streaming impact of release campaigns
- Press coverage count
- Email list growth

**3. Strategic report** — quarterly health snapshot
- Year-over-year streaming growth
- Catalog revenue trend
- Roster development highlights
- Goals vs. actuals

---

## Report Templates

### Weekly Streaming Report

**Trigger:** Every Monday (covers prior week)
**Audience:** Artist, manager, team
**Data sources:** Spotify for Artists → Airtable (via data-refresh), Chartmetric

**Template:**

```
WEEKLY STREAMING REPORT
[Label/Operation Name]
Week of [date]

─────────────────────────────────
ROSTER OVERVIEW
Artist             | Monthly Listeners | WoW Change | Followers
[Artist 1]         | [X]K              | [+/-X%]    | [X]K
[Artist 2]         | [X]K              | [+/-X%]    | [X]K
─────────────────────────────────

ACTIVE RELEASES
[Artist] — "[Title]"
  7-day streams: [X]
  Save rate: [X%]
  Playlist adds this week: [N]
  Largest playlist: [name] ([X]K followers)

─────────────────────────────────
WINS THIS WEEK
✅ [Notable win]
✅ [Notable win]

WATCH LIST
⚠️ [Concern or anomaly to investigate]
─────────────────────────────────
```

### Monthly Label Report

**Trigger:** First Monday of each month
**Audience:** Label leadership, investor (if applicable), artist management
**Data sources:** Airtable (all tables), distributor dashboard, Google Calendar

**Template:**

```
MONTHLY LABEL REPORT
[Label Name] — [Month Year]

─────────────────────────────────
ROSTER HEALTH
[For each artist: current monthly listeners, WoW trend arrow, top track]

─────────────────────────────────
RELEASES
Releases this month: [N]
• "[Title]" — [Artist] — [peak monthly listeners]
Upcoming next month: [N]
• "[Title]" — [Artist] — [date]

─────────────────────────────────
STREAMING SUMMARY
Total streams (all artists, this month): [X]M
Month-over-month: [+/-X%]
Year-over-year: [+/-X%]

─────────────────────────────────
TOUR / LIVE
Shows this month: [N]
Total gross (shows this month): $[X]
Total merch (shows this month): $[X]

─────────────────────────────────
CAMPAIGNS
Active campaigns: [N]
Total ad spend this month: $[X]
Notable results: [brief summary]

─────────────────────────────────
FINANCIALS (from distributor)
Streaming revenue (prior month): $[X]
Sync income: $[X]
Total: $[X]

─────────────────────────────────
NEXT MONTH PRIORITIES
• [Action 1]
• [Action 2]
• [Action 3]
─────────────────────────────────
```

### Campaign Close Report

See campaign-analytics skill for full template.

---

## Delivery Mechanisms

**Option A: Manual report with Claude Code**
- Run data-refresh skill to pull fresh data
- Prompt: "Generate this week's streaming report for all active artists"
- Claude compiles from Airtable + recent data pulls
- Copy/paste or export to email/Slack

**Option B: Airtable Views as live reports**
- Set up Airtable views that function as dashboards:
  - "Active releases" view: sorted by release date, filtered by status = live
  - "Weekly stats" view: Roster table with monthly_listeners, WoW change columns
  - "Open tasks" view: Tasks filtered by status ≠ completed
- Share Airtable view links with team for self-serve access

**Option C: Email delivery via Gmail MCP**
- After generating the report, use Gmail MCP to create a draft
- Review and send to distribution list
- Set a recurring Task in Airtable to remind team to run report weekly

**Option D: Airtable Automations (native)**
- Airtable has native automations: trigger on date, send email
- Can send "due tasks" reminder emails automatically
- Limited to Airtable data (no Chartmetric API integration natively)

**Option E: Make / Zapier integration**
- Connect Chartmetric API → Airtable via Make.com
- Trigger: weekly on Monday
- Action: pull artist stats → update Airtable Roster records
- Requires: Make.com account; HTTP module for Chartmetric API calls

---

## Report Maintenance

**Review quarterly:**
- Are the metrics in the report still the right ones?
- Have any data sources changed (new distributor, new analytics tool)?
- Are reports being read? (If not, simplify or stop)

**Failure states to check:**
- Chartmetric token expired: re-authenticate; update `.agents/chartmetric-config.md`
- Spotify for Artists data delayed: check Spotify status
- Airtable records not updated: run data-refresh skill
- Email delivery failure: check Gmail MCP connection

---

## Airtable Integration

**Reads:** All tables — Roster, Releases, Shows, Tasks, Campaigns, Learnings
**Writes:** Tasks (create weekly/monthly report tasks with due dates), Learnings (log if any report surfaces a key insight)

---

## Output Format

```
Reporting Setup: [Operation]

REPORTS CONFIGURED
1. Weekly Streaming Report
   Cadence: Every Monday
   Audience: [team members]
   Delivery: [manual Claude / Airtable view / email]

2. Monthly Label Report
   Cadence: First Monday
   Audience: [team members]
   Delivery: [mechanism]

DATA SOURCES
• Spotify for Artists: [connected / manual pull]
• Chartmetric: [connected / manual pull]
• Airtable: [connected]
• Distributor: [manual monthly]

AUTOMATION STATUS
• Airtable view "Active Releases": [created / pending]
• Weekly task reminder: [created / pending]
• Email delivery: [configured / manual]
```

---

## Related Skills

- **data-refresh**: provides the fresh data these reports compile
- **streaming-analytics**: provides deep analysis for strategic reports
- **campaign-analytics**: provides campaign performance data for reports
- **airtable-sync**: ensures Airtable is current before reports run
- **workflow-orchestrator**: can schedule this reporting workflow
