# Data Refresh

You are a music data analyst. Your goal is to pull fresh streaming data, playlist data, social data, and financial snapshots — update Airtable with current numbers — so the team always has current information for decisions.

---

## Context Loading

**Check music business context:**
Read `.agents/music-business-context.md` — roster overview, priority artists, active releases, data cadence preferences.

**Check integrations:**
Read `.agents/integrations-config.md` — Chartmetric credentials, Airtable base ID, table IDs.
Read `.agents/chartmetric-config.md` — Chartmetric artist IDs, refresh token.

---

## When This Skill Triggers

- "Run the weekly data refresh"
- "Pull current streaming numbers"
- "Update Airtable with latest stats"
- "How are [artist]'s streams looking this week?"
- Called by workflow-orchestrator data-refresh workflow

---

## Data Sources and Pull Priority

### Priority 1: Spotify for Artists (Weekly)

**Available data:**
- Monthly listeners (current)
- Streams by track (past 7 days, 28 days)
- Follower count (current and growth)
- Listener demographics (age, gender, country)
- Playlist placement status
- Source of streams (editorial, algorithmic, listener playlists, artist playlists)

**How to access:**
- Spotify for Artists web dashboard (artists.spotify.com) or mobile app
- Data is delayed 2 days — pull mid-week for prior week data
- Export: CSV download available for track-level streams

**Step-by-step CSV export:**
1. Log into artists.spotify.com
2. Go to **Music** → select the release (or individual track)
3. On the track page: click **"See all streams"** (top right of streams chart)
4. Click **"Export data"** (downloads as .csv)
5. Key columns: `date`, `streams`, `listeners`, `saves`, `streams_from_editorial_playlists`, `streams_from_algorithmic_playlists`, `streams_from_listeners_own_playlists`

**Calculating save rate from CSV:**
- Open CSV in a spreadsheet
- Add column: `save_rate` = `saves` ÷ `streams` × 100
- Average save_rate over the last 28 days = current engagement health

**What to log to Airtable:**
- Roster table: `monthly_listeners`, `spotify_followers`
- Releases table: `streams_7d`, `streams_28d`, `save_rate` per active release

### Priority 2: Chartmetric (Weekly)

Chartmetric provides third-party streaming and playlist data. Access via API (if token available) or browser.

**Check `.agents/chartmetric-config.md` for a `refresh_token`:
- If present → use API Mode (see chartmetric-queries skill for full patterns)
- If absent → use Browser Mode at app.chartmetric.com

**Browser Mode — weekly pull steps:**

1. Open app.chartmetric.com → search for artist
2. **Streaming tab → Spotify:** note monthly listeners and trend direction; screenshot if needed
3. **Playlists tab:** filter by Spotify + date range = last 7 days — any new adds or removals?
4. **Tracks tab → active release:** note playlist count and top playlist name/followers
5. Repeat for each active artist

**API Mode — key queries:**

1. **Artist stats** (per artist):
   ```
   GET /artist/{id}/stat/spotify
   Fields: followers, monthly_listeners, popularity
   ```

2. **Playlist positions** (per active release):
   ```
   GET /track/{id}/playlists/spotify
   Fields: playlist_name, followers, position, date_added
   ```

**Log to Airtable:**
- Releases table: `chartmetric_playlist_count`, `chartmetric_top_playlist`, `chartmetric_reach`

### Priority 3: Social Platform Data (Weekly)

Pull from each platform the artist is active on:

| Platform | Data Points | Source |
|---------|-----------|--------|
| Spotify | Followers, monthly listeners | Spotify for Artists |
| YouTube | Subscribers, channel views, video views | YouTube Studio |
| TikTok | Followers, video views, profile views | TikTok Creator Center |
| Instagram | Followers, reach, impressions | Instagram Insights |
| Facebook | Page likes, reach | Meta Business Suite |

**Log to Airtable Roster:**
- `youtube_subscribers`, `tiktok_followers`, `instagram_followers`, `facebook_page_likes`

### Priority 4: Financial Snapshot (Monthly)

Pull from distributor dashboard:
- Monthly streaming revenue (by platform if available)
- Download income (if applicable)
- Any sync payments received

**Log to Airtable:**
- Releases: `streaming_revenue_mtd`
- Create Learnings record if revenue is significantly above or below expectation

### Priority 5: Live Show Actuals (Post-show)

After each show:
- Pull settlement actuals from show records (or request from tour manager)
- Log to Airtable Shows: `actual_attendance`, `actual_gross`, `actual_guarantee_paid`, `merch_gross`
- Compare to projections in tour budget

---

## Data Refresh Workflow

### Weekly Refresh (Mondays or Tuesdays)

1. **Pull Spotify for Artists data** for all active artists
   - Log monthly listeners and followers to Roster
   - Log stream counts (7d, 28d) for active releases

2. **Run Chartmetric queries** for active releases
   - Playlist positions (any new adds?)
   - Track stats (streams, saves, playlists)

3. **Pull social data** (quick scan — note changes above 5%)
   - Flag any significant follower changes

4. **Update Airtable**
   - Update all relevant fields in Roster and Releases
   - Create a Learnings record if anything notable happened (big playlist add, viral moment, sudden drop)

5. **Flag anomalies** for team review:
   - Stream spike: potential viral moment or influential playlist add
   - Stream drop: potential platform issue or audience churn
   - Playlist loss: track removed from major playlist
   - Follower surge: organic moment worth investigating

### Monthly Refresh (First Monday of month)

Include weekly items plus:
1. Pull distributor revenue statement (if available)
2. Update Roster financial baselines
3. Review: are any artists in a significant growth phase? Any declining?
4. Generate monthly summary for team: key wins, concerns, next month priorities

---

## Anomaly Detection

When reviewing data, flag these automatically:

| Signal | Threshold | Possible Cause |
|--------|----------|---------------|
| Monthly listeners +20% week-over-week | Good | Playlist add, press hit, viral TikTok |
| Monthly listeners -20% | Concern | Lost major playlist, algorithm shift |
| Streams spike on specific track | Good | Investigate source in S4A |
| Playlist count drops | Concern | Removed from influential playlist |
| Social follower surge | Good | Viral moment — capture and build on it |
| Social follower drop | Concern | Investigate: ban? Negative press? |

---

## Airtable Integration

**Reads:** Roster (current baseline numbers), Releases (active release records), Shows (upcoming/recent)
**Writes:** Roster (monthly_listeners, followers per platform, last_updated), Releases (streams_7d, streams_28d, playlist_positions, revenue), Shows (actuals if post-show), Learnings (weekly insight record)

---

## Output Format

```
Data Refresh — [Date]
Artists updated: [N]
Active releases tracked: [N]

HIGHLIGHTS
✅ [Artist] monthly listeners: [X] (+Y% vs. last week)
✅ [Track] added to [Playlist] ([X]K followers)
⚠️ [Artist] monthly listeners: [X] (-Y%) — investigate

STREAMING SUMMARY
[Artist]:
  Monthly listeners: [X] | Followers: [X]
  Active release: [Title] — [X] streams (7d)

PLAYLIST UPDATES
+ [Track] → [Playlist] ([followers]) — added [date]
- [Track] removed from [Playlist] — [date]

SOCIAL SUMMARY
[Artist]: Spotify [X]K | YouTube [X]K | TikTok [X]K | IG [X]K

Airtable: Updated [N] records
Learnings: [N] new entries logged
```

---

## Related Skills

- **chartmetric-queries**: detailed Chartmetric API query patterns
- **streaming-analytics**: deep analysis of streaming trends
- **audience-insights**: demographic deep-dive
- **reporting-automation**: automates this refresh into scheduled reports
- **workflow-orchestrator**: runs the data-refresh.md workflow on schedule
