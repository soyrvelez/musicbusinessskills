# Data Refresh Workflow

Periodic data pull and Airtable sync cycle. Use this ref when the user wants to update their operational data from streaming platforms, run a data refresh, or automate recurring data pulls.

---

## Overview

The data refresh is a recurring operational task that keeps your Airtable-based intelligence current. Run it weekly, bi-weekly, or monthly depending on release activity.

**Recommended frequency:**
- **Active release period** (within 6 weeks of a release): weekly
- **Active touring**: after each show for settlement; weekly for streaming
- **Maintenance mode** (no active release): monthly

**What gets refreshed:**
1. Streaming data (Spotify, Apple Music, YouTube)
2. Chartmetric artist data (if access available)
3. Social follower counts and engagement
4. Financial data (royalty estimates, if available)
5. Playlist adds / drops
6. Live show actuals (if shows happened)

---

## Phase 1: Streaming Data Pull

**Goal:** Update monthly listener counts, stream totals, and market data.

**Skills involved:** streaming-analytics, chartmetric-queries

**Sources to pull (in priority order):**

**Spotify for Artists (primary):**
1. Open Spotify for Artists → Profile artist
2. Pull and log:
   - Monthly listeners (current)
   - Total streams (this week, this month)
   - Audience demographics: age, gender, top cities
   - Top songs (by streams this period)
   - Source of streams: editorial, algorithmic, listener collections, other
   - Playlist adds/removals since last refresh

**Chartmetric (if configured in `.agents/chartmetric-config.md`):**
```
GET /artist/{chartmetric_artist_id}/stat/spotify
GET /artist/{chartmetric_artist_id}/playlists
GET /artist/{chartmetric_artist_id}/where-people-listen
```

See `tools/integrations/chartmetric.md` for full API reference.

Pull per artist:
- Chartmetric Score (overall momentum indicator)
- Playlist reach (total followers of playlists featuring the artist)
- Market breakdown (% of listeners per country)
- Trending direction: up / down / flat

**Apple Music:**
- Via Apple Music for Artists: streams, plays, top songs, Shazam data
- Not as granular as Spotify; log what's available

**YouTube:**
- Via YouTube Studio: views, watch time, subscriber change
- If using Chartmetric: pull YouTube video stats

**Log all data to Airtable:**
Create or update a monthly snapshot record. Track trends, not just snapshots.

---

## Phase 2: Playlist Audit

**Goal:** Know which playlists you're on and which you dropped from.

**Skills involved:** chartmetric-queries, streaming-analytics

**Steps:**
1. Pull current editorial playlist list per artist
2. Compare to last refresh's list:
   - New adds: log as wins → investigate what triggered them
   - Drops: log → investigate why (release cycle ended? algorithm shift?)
3. Log to Airtable:
   - Artist, playlist name, playlist followers, date added/dropped, source

**Chartmetric playlist pull:**
```
GET /artist/{id}/playlists?type=editorial&status=current
GET /artist/{id}/playlists?type=algorithmic&status=current
```

**Action triggers:**
- New editorial add: celebrate, note in Learnings, use in pitch materials
- Drop from major playlist: investigate → was it a release cycle end? → consider catalog push strategy
- New market editorial add: investigate → is a new territory emerging? → load market-localization ref

---

## Phase 3: Social Data Pull

**Goal:** Track follower and engagement trends.

**Data to pull per platform:**

**Instagram:**
- Follower count
- Average engagement rate (likes + comments / followers)
- Top post this period

**TikTok:**
- Follower count
- Average video views
- Any viral moments (posts >10K views)

**YouTube:**
- Subscriber count
- Total views (channel and per video this period)
- Top video this period

**Spotify (artist followers):**
- Follower count
- Follower change vs. last period

**Log to Airtable:** Create or update a monthly social snapshot. Note trends and outliers.

---

## Phase 4: Financial Snapshot

**Goal:** Track income streams as they become available.

**Data sources:**

**Distributor dashboard (DistroKid, TuneCore, CD Baby, AWAL, etc.):**
- Monthly royalty estimate (real-time estimates, not final)
- Per-platform breakdown
- Per-release breakdown
- Territory breakdown

**PRO dashboard (ASCAP, BMI, SOCAN, SACM, etc.):**
- Statement availability (quarterly or semi-annual)
- Performance royalty amounts
- Public performance (radio, TV, venue)

**SoundExchange / neighboring rights:**
- Statement availability (quarterly)

**Sync income:**
- Log any sync payments received

**Merchandise:**
- If using Shopify, Bandcamp, or tour merch: pull period sales

**Log to Airtable:**
- This data is most useful as trends; log to Learnings or a custom financial notes field

---

## Phase 5: Live Show Data (If Shows Happened)

**Goal:** Confirm show actuals are logged.

**Skills involved:** tour-settlement

**Steps:**
1. For any shows since last refresh: confirm settlement is complete
2. Log to Airtable Shows:
   - Actual attendance
   - Gross revenue (ticket sales)
   - Net guarantee paid
   - Merchandise gross (if tracked)
3. Flag any shows where settlement is outstanding

---

## Phase 6: Airtable Sync & Cleanup

**Goal:** Ensure Airtable is the accurate source of truth.

**Skills involved:** airtable-sync

**Steps:**
1. Update all artist records in Roster table:
   - Monthly listener count
   - Social follower counts
   - Last updated date
2. Update Releases table:
   - Stream counts for active releases
   - Playlist add status
3. Update Tasks table:
   - Close any tasks completed since last refresh
   - Move any stale tasks to review (are they still relevant?)
4. Update Shows table:
   - Confirm all recent show actuals are logged
5. Learnings table:
   - Log any notable trends or insights from this refresh

---

## Phase 7: Trend Analysis & Alerts

**Goal:** Identify anything that needs immediate action.

**Steps:**
1. Compare this refresh to last refresh:
   - Monthly listeners: up or down significantly (>10% change)?
   - Emerging market: a new territory appearing in top 10?
   - Playlist momentum: trajectory of editorial playlist adds?
   - Social: unusual spike or drop?

2. Trigger alerts for:
   - **Positive**: New market emerging → load market-localization ref → consider market-specific action
   - **Positive**: Major playlist add → note in Learnings → use in pitch materials for next release
   - **Negative**: Monthly listeners dropping >10% MoM → flag → investigate cause
   - **Negative**: Stale release (release 6+ weeks old, still marketed) → consider catalog strategy

3. Create Airtable Tasks for any action items generated

---

## Data Refresh Cadence

**Weekly refresh (active release):**
- Spotify streaming data
- Playlist audit
- New editorial/algorithmic adds

**Monthly refresh (standard):**
- All streaming data
- Social follower counts
- Chartmetric scores
- Financial estimates
- Trend analysis

**Quarterly (with quarterly planning):**
- Full data pull
- Trend analysis over 90 days
- Benchmarking vs. comparable artists
- Input into quarterly planning session

---

## Data Refresh Airtable Map

| Data Type | Table | Action |
|-----------|-------|--------|
| Streaming stats | Roster | Update monthly listener, last_updated |
| Playlist adds | Learnings | Log new adds with date |
| Social counts | Roster | Update follower fields |
| Show actuals | Shows | Update attendance, gross |
| Financial | Learnings | Log income snapshot as note |
| Action items | Tasks | Create tasks for any triggered actions |

---

## Automation Opportunities

The data refresh is a candidate for automation:
- Chartmetric has a REST API that can be scheduled
- Airtable has an automations feature for triggered updates
- A simple script can pull Chartmetric data → push to Airtable weekly

See `tools/integrations/chartmetric.md` for the API patterns.
When automation is set up, the data-refresh workflow reduces to: review → log insights → create action items.
