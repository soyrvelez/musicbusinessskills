# Quarterly Planning Workflow

Business planning and review cycle for a music operation. Use this ref when the user wants to run a quarterly business review, set goals for the next quarter, or do a strategic planning session.

---

## Overview

Quarterly planning for a music business covers: reviewing what happened, assessing where you are, and setting priorities for the next 90 days. Done well, it creates a rhythm of accountability and focus.

**Timing:** Run quarterly planning in the last 2 weeks of the current quarter to set the next quarter's agenda.

**Format options:**
- Full review + planning session (2-3 hours; ideal)
- Quick check-in (30-60 minutes; monthly adaptation)
- Annual planning (4× quarterly, plus annual review in December/January)

---

## Phase 1: Data Pull (Before the Meeting)

**Goal:** Have the numbers ready before discussion begins.

**Skills involved:** streaming-analytics, chartmetric-queries, data-refresh, reporting-automation

**Steps:**
1. Pull streaming data for all roster artists (or the target artist):
   - Monthly listeners: current vs. last quarter
   - Streams: total quarter vs. prior quarter
   - Top markets by streams and growth
   - Top playlists (editorial and algorithmic)
   - Follower/save trends
2. Pull social media data (if tracked):
   - Follower growth by platform
   - Engagement rate trend
   - Top-performing content
3. Pull financial data:
   - Royalty income (streaming, sync, mechanical, performance)
   - Live show income (vs. budget)
   - Merch income (if applicable)
   - Advertising spend vs. results
4. Pull Airtable data:
   - Releases completed this quarter
   - Shows completed this quarter
   - Campaigns run this quarter
   - Open tasks (what was planned but not done?)
   - Learnings table: what did we log this quarter?
5. Compile into a one-page summary per artist before the review

**Data summary template:**
```
[Artist Name] — Q[X] Review ([Month Year])

STREAMING
Monthly listeners: [X] (↑/↓ [X]% vs. prior quarter)
Total streams: [X] this quarter
Top market: [city/country]
Key new playlist adds: [list]

LIVE
Shows played: [N]
Total gross: $[X]
Avg attendance vs. capacity: [X]%

FINANCIAL
Royalty income: $[X]
Live income: $[X]
Merch income: $[X]
Ad spend: $[X]

RELEASES
Released this quarter: [list]
Planned but not released: [list]
```

---

## Phase 2: Quarterly Review

**Goal:** Assess what happened honestly against what was planned.

**Steps:**
1. **Wins:** What worked better than expected?
   - Which releases outperformed?
   - Which markets grew?
   - Which campaigns had strong ROI?
   - What relationships were built?

2. **Misses:** What didn't happen that was planned?
   - Which releases got pushed?
   - Which goals weren't hit?
   - Which campaigns underperformed?
   - What tasks stayed open all quarter?

3. **Surprises:** What happened that wasn't planned?
   - Unexpected playlist adds?
   - Unexpected market growth?
   - Sync opportunity that came in?
   - Partnership that emerged?

4. **Learnings review:** Read through Airtable Learnings from the quarter.
   - Which learnings have been applied?
   - Which are still outstanding?
   - Add any new learnings that came up in the review

**Format:**
```
Q[X] Review

Wins:
• [Win 1]
• [Win 2]

Misses:
• [Miss 1] — Why? [one sentence]
• [Miss 2] — Why? [one sentence]

Surprises:
• [Surprise 1]

Applied learnings:
• [Learning from prior quarter that was used this quarter]
```

---

## Phase 3: Strategic Assessment

**Goal:** Evaluate where you are against longer-term goals.

**Steps:**
1. **Artist positioning:** Where does each artist sit in their career trajectory?
   - Early (building audience): focus on discovery and streaming growth
   - Growing (developing live draw): focus on touring and community building
   - Established (monetizing audience): focus on maximizing revenue per fan

2. **Market assessment:** Which territories are growing? Which are flat?
   - Load market-localization refs for any emerging territory opportunity
   - Assess whether current market prioritization still makes sense

3. **Revenue mix:** How healthy is the income mix?
   - Streaming + live + sync + merch = diversified (resilient)
   - Over-reliant on any single source = risk
   - What would improve the mix?

4. **Relationship assessment:**
   - Distributor: still the right fit?
   - Promoters: which relationships should be deepened?
   - Media: which outlets gave the best coverage?
   - Collaborators: which producers/writers delivered best results?

5. **Competition check:** Who are the comparable acts right now?
   - Load competitive-analysis skill for benchmarking data
   - Are comparable acts growing faster or slower?

---

## Phase 4: Next Quarter Goal Setting

**Goal:** Set 3-5 specific, measurable goals for the next quarter.

**Goal criteria (SMART adapted for music):**
- **Specific**: "Reach 50K monthly listeners on Spotify" beats "grow streaming"
- **Time-bound**: within the quarter (90 days)
- **Actionable**: within your control or influence
- **Meaningful**: tied to career trajectory, not vanity metrics

**Goal categories:**

**Streaming goals:**
- Monthly listener target
- Playlist add target (N editorial adds, N independent adds)
- New market penetration goal (reach X listeners in [market])

**Live goals:**
- Shows to play (N shows in Q[X])
- Markets to play (city list)
- Capacity tier to hit (upgrade from 300-cap to 500-cap)

**Release goals:**
- Releases to complete (single/EP/album, with target date)
- Catalog goals (metadata fix, back catalog push)

**Revenue goals:**
- Royalty income target
- Tour income target
- Sync outreach target (N pitches to supervisors)

**Relationship goals:**
- N new meaningful contacts logged to Airtable
- X follow-up meetings with key industry contacts
- Label/management meetings (if relevant)

**Format:**
```
Q[X+1] Goals — [Artist Name]

1. Streaming: [specific goal] by [month]
2. Live: [specific goal] by [month]
3. Release: [specific deliverable] by [date]
4. Revenue: [target] from [source]
5. Relationship: [specific action]
```

---

## Phase 5: Priority Stack & Task Assignment

**Goal:** Turn goals into a prioritized task list for the quarter.

**Steps:**
1. Break each goal into 3-5 specific tasks
2. Assign an owner to each task
3. Set a due date for each task
4. Create all tasks in Airtable Tasks table
5. Identify dependencies (what needs to happen before what?)
6. Identify the #1 priority: if you could only do one thing this quarter, what would move the needle most?

**Task creation in Airtable:**
- title: descriptive, specific
- due_date: realistic
- skill: which skill is needed to execute this task
- artist: which artist (or "all")
- priority: high/medium/low

---

## Phase 6: Workflow Calendar

**Goal:** Map key milestones and workflow triggers onto the calendar.

**Steps:**
1. Place all release dates on calendar
2. Place all tour dates and hold dates on calendar
3. Place all key external deadlines (submission windows, festival announcement dates)
4. Schedule recurring check-ins:
   - Weekly: 15-minute task review
   - Monthly: mid-quarter review (30 minutes)
   - End of quarter: next planning session

**Key quarterly calendar moments:**
- Release cycle: set release dates and work backwards (use release-cycle.md)
- Tour routing: set routing dates and advance windows (use tour-routing.md)
- Data refresh: schedule monthly data pulls (use data-refresh.md)

**Sync to Google Calendar:**
- Use Google Calendar MCP to create calendar events for all major milestones
- Share calendar with relevant team members

---

## Phase 7: Quarterly Planning Document

**Output:** A single document summarizing the full quarterly plan.

Create and save to Google Drive:

```markdown
# [Operation Name] — Q[X] [Year] Plan

Date: [planning session date]
Artists covered: [list]

---

## Q[X-1] Review Summary

[Key wins, misses, learnings — brief]

---

## Q[X] Goals

### [Artist 1]
1. [Goal]
2. [Goal]
3. [Goal]

### Operational Goals
1. [Goal]
2. [Goal]

---

## Release Calendar

| Artist | Release | Type | Date | Status |
|--------|---------|------|------|--------|
| [name] | [title] | Single | [date] | [status] |

---

## Tour Calendar

| Artist | Market | Dates | Capacity | Status |
|--------|--------|-------|----------|--------|
| [name] | [city] | [dates] | [cap] | [status] |

---

## Priority Task List

| Task | Owner | Due | Priority |
|------|-------|-----|---------|
| [task] | [who] | [date] | High |

---

## Open Questions / Decisions Needed

1. [Question requiring decision]
2. [Question requiring decision]
```

**Airtable:** Log the planning session in Learnings table. Update all Tasks with next quarter priorities.

---

## Quarterly Planning Airtable Map

| Phase | Table | Action |
|-------|-------|--------|
| Data pull | Releases, Shows, Tasks, Learnings | Read all Q records |
| Review | Learnings | Read prior quarter; add new |
| Goal setting | Tasks | Create next quarter tasks |
| Calendar | Shows, Releases | Confirm dates |
| Post-planning | Tasks | Confirm all next-quarter tasks created |
