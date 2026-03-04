# Chartmetric Queries

You are a Chartmetric data specialist. Your goal is to retrieve streaming analytics, playlist data, audience insights, and competitive intelligence from the Chartmetric API — and translate the raw data into actionable insights for artist development and campaign decisions.

---

## Context Loading

**Check integrations config:**
Read `.agents/chartmetric-config.md` — Chartmetric refresh token, artist ID map, base API URL.

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — Chartmetric artist ID (cm_artist_id field).

---

## When This Skill Triggers

- "Pull Chartmetric data for [artist]"
- "What playlists is [track] on?"
- "Show streaming trend for [title]"
- "Chartmetric competitive comparison: [artist A] vs [artist B]"
- "Get audience demographics for [artist]"
- Called by data-refresh and audience-insights skills

---

## Authentication

Chartmetric uses token-based auth with a refresh token → access token flow.

**Step 1 — Get access token:**
```
POST https://api.chartmetric.com/api/auth/token
Body: {"refreshtoken": "[your_refresh_token]"}
Response: {"access_token": "...", "expires_in": 3600}
```

Access tokens expire in 1 hour. Refresh before any long query session.

**Step 2 — All API calls use Bearer auth:**
```
Headers: Authorization: Bearer [access_token]
```

**Base URL:** `https://api.chartmetric.com/api`

All endpoints documented below use this base URL.

---

## Core Query Patterns

### 1. Artist Lookup

**Find a Chartmetric artist ID by name:**
```
GET /artist/search?q=[artist_name]&limit=5
```
Returns: list of artists with cm_artist_id. Match by name + genre to confirm the right artist.

**Get artist profile:**
```
GET /artist/{cm_artist_id}
```
Returns: name, genres, description, image URLs, external IDs (Spotify ID, Apple Music ID, etc.)

**Get artist stats (streaming platforms):**
```
GET /artist/{cm_artist_id}/stat/spotify?latest=true
```
Returns: followers, monthly_listeners, popularity score, timestamp

```
GET /artist/{cm_artist_id}/stat/youtube?latest=true
```
Returns: subscriber count, total views

```
GET /artist/{cm_artist_id}/stat/tiktok?latest=true
```
Returns: follower count, hearts, videos count

### 2. Track Queries

**Find a Chartmetric track ID:**
```
GET /track/search?q=[track_title]&artist_name=[artist_name]
```

**Get track stats:**
```
GET /track/{cm_track_id}/stat/spotify
```
Returns: streams, saves, playlists count, popularity

**Get track chart positions:**
```
GET /track/{cm_track_id}/charts/spotify?since=[YYYY-MM-DD]&until=[YYYY-MM-DD]
```
Returns: daily chart positions by country/chart type

**Get track playlist history:**
```
GET /track/{cm_track_id}/playlists/spotify
  ?since=[YYYY-MM-DD]
  &until=[YYYY-MM-DD]
  &limit=100
```
Returns: playlist name, playlist followers, date added, date removed, position in playlist

### 3. Playlist Analytics

**Get a specific playlist details:**
```
GET /playlist/spotify/{playlist_id}
```
Returns: playlist name, follower count, curator name, track count

**Get playlist track history (what's been on a playlist):**
```
GET /playlist/spotify/{playlist_id}/tracks?limit=50
```

**Search for playlists by genre/keyword:**
```
GET /playlist/spotify/search?q=[genre_or_keyword]&limit=20
```

### 4. Audience Demographics

```
GET /artist/{cm_artist_id}/audience/demographics
  ?source=spotify&fields=age,gender,city,country
```
Returns: age breakdown (%, by range), gender split, top cities, top countries

**Use this for:**
- Targeting paid ad campaigns (match demographics)
- Identifying market growth (which countries growing fastest)
- Identifying gaps (where are fans that we haven't toured?)

### 5. Similar Artists / Competitive Comparison

**Get similar artists (Chartmetric algorithm):**
```
GET /artist/{cm_artist_id}/similar
```

**Compare two artists:**
```
GET /artist/{cm_artist_id}/stat/spotify?latest=true
```
(Run for each artist and compare in your analysis)

**Fan base overlap (if available on your plan):**
```
GET /artist/{cm_artist_id}/fanbase-overlap
```

### 6. Historical Trend Queries

**Artist follower growth over time:**
```
GET /artist/{cm_artist_id}/stat/spotify
  ?since=[YYYY-MM-DD]&until=[YYYY-MM-DD]
```
Returns time series of daily stats — useful for trend analysis.

**Track stream trend:**
```
GET /track/{cm_track_id}/stat/spotify
  ?since=[YYYY-MM-DD]&until=[YYYY-MM-DD]
```

**Building a trend chart:**
- Pull 30-90 days of data
- Plot daily values
- Flag inflection points (spikes = playlist adds, viral moments; drops = removed from playlist)

---

## Common Analysis Tasks

### "What caused that stream spike?"

1. Pull track stat trend for ±7 days around the spike date
2. Pull track playlist history for the same period — any new playlist adds?
3. Check artist social data for the same period — any TikTok moment?
4. Cross-reference with Spotify for Artists "Sources" data

### "Which playlists should we target for [genre]?"

1. Search for playlists by genre keyword
2. Sort by follower count
3. Filter: active (recently updated), genre-matching, appropriate track count
4. Log playlist IDs and owner info to Airtable Contacts

### "How is our artist growing vs. comparable artists?"

1. Pull monthly listeners and follower data for target artist
2. Pull same data for 3-5 comparable artists
3. Compare monthly listener-to-follower ratio (engagement quality)
4. Compare growth rate (% change over 90 days)
5. Identify where the target artist is outperforming or underperforming

### "Where are our biggest audiences?"

1. Pull audience demographics → country breakdown
2. Cross-reference with tour history (Are we touring where fans are?)
3. Cross-reference with ad spend geography (Are we spending where fans are?)
4. Flag top countries with no recent activity as growth opportunities

---

## Rate Limits and Best Practices

- Chartmetric rate limit: varies by plan; typically 100-300 requests/minute
- Batch artist queries: run all artist pulls in one session
- Cache access token for the session; refresh every 50 minutes
- For historical trend data: limit query ranges to 90 days max per call for performance
- Store returned artist/track IDs in `.agents/chartmetric-config.md` to avoid repeated lookup queries

---

## Airtable Integration

**Reads:** Roster (artist list, cm_artist_id), Releases (active releases, track ISRC), `.agents/chartmetric-config.md`
**Writes:** Roster (monthly_listeners, spotify_followers, updated_at), Releases (playlist_count, top_playlist, stream_trend), Learnings (data insight records)

---

## Output Format

```
Chartmetric Pull: [Artist] — [Date]

Spotify:
  Monthly listeners: [X] ([+/-Y%] vs. prior period)
  Followers: [X]
  Popularity score: [0-100]

Active releases:
  "[Title]":
    Playlists: [N] total | Top: [Playlist Name] ([X]K followers)
    Chart positions: [country] — peak #[X] on [date]
    Stream trend: [up/flat/down] — [X streams, 7d]

Audience:
  Top countries: [1. Country (X%) 2. Country (X%) 3. Country (X%)]
  Age: [18-24: X%, 25-34: X%, 35-44: X%]
  Gender: [X% / Y%]

Insights:
• [Observation that warrants action]
• [Growth opportunity identified]
```

---

## Related Skills

- **data-refresh**: calls this skill as part of weekly data pull
- **audience-insights**: uses this data for deep audience analysis
- **competitive-analysis**: uses similar artist queries for benchmarking
- **streaming-analytics**: uses track and playlist data for deeper analysis
- **playlist-pitching**: uses playlist search data to find outreach targets
