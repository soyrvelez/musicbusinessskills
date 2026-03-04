# Chartmetric Integration

Chartmetric provides streaming analytics, playlist tracking, audience insights, and competitive intelligence via REST API.

---

## Connection

**Type:** REST API (no MCP — called directly via HTTP)
**Base URL:** `https://api.chartmetric.com/api`
**Authentication:** Bearer token (JWT refreshed periodically)
**Config file:** `.agents/chartmetric-config.md`

---

## Authentication

Chartmetric uses a two-step auth flow:

**Step 1: Get access token**
```bash
curl -X POST https://api.chartmetric.com/api/auth/token \
  -H "Content-Type: application/json" \
  -d '{"refreshtoken": "YOUR_REFRESH_TOKEN"}'
```
Response: `{ "token": "eyJ...", "expires_in": 3600 }`

**Step 2: Use token in requests**
```bash
curl https://api.chartmetric.com/api/artist/12345/stat/spotify \
  -H "Authorization: Bearer eyJ..."
```

Tokens expire in ~1 hour. Cache and refresh as needed.

---

## Key Endpoints

### Artist Data

**Monthly listeners (Spotify):**
```
GET /artist/{cmid}/stat/spotify?since=2024-01-01&until=2024-12-31
```
Returns: daily monthly listener counts, follower counts

**Where people listen:**
```
GET /artist/{cmid}/where-people-listen?dsps=spotify&latest=true
```
Returns: top countries and cities by listener percentage

**Chartmetric Score:**
```
GET /artist/{cmid}/score?type=cm_score&since=2024-01-01
```
Returns: overall artist momentum score (0-100)

**Artist search (find cmid by name):**
```
GET /artist/search?q=artist+name&limit=5
```

### Playlists

**Current playlists:**
```
GET /artist/{cmid}/playlists?type=editorial&status=current&limit=100
```
Types: `editorial`, `algorithmic`, `branded`, `listener`
Status: `current`, `past`

**Playlist details:**
```
GET /playlist/{playlist_id}/tracks
```

**Artist playlist reach:**
```
GET /artist/{cmid}/stat/spotify?fields=sp_playlist_total_reach
```

### Track Data

**Track stats:**
```
GET /track/{track_cmid}/stat/spotify?since=YYYY-MM-DD
```

**Find track cmid:**
```
GET /track/search?q=track+name&artist=artist+name
```

### Audience & Demographics

**Fan demographics:**
```
GET /artist/{cmid}/fanmetrics?dsps=spotify&latest=true
```
Returns: age groups, gender breakdown, top cities

### Social Stats

**Social media stats:**
```
GET /artist/{cmid}/stat/instagram?since=YYYY-MM-DD
GET /artist/{cmid}/stat/tiktok?since=YYYY-MM-DD
GET /artist/{cmid}/stat/youtube?since=YYYY-MM-DD
```

### Competitive Analysis

**Compare artists:**
```
GET /artist/compare?ids={cmid1},{cmid2},{cmid3}&metrics=sp_monthly_listeners,cm_score
```

---

## Common Query Patterns (for chartmetric-queries skill)

**Monthly listeners trend (last 90 days):**
```python
since = (today - 90 days).strftime('%Y-%m-%d')
GET /artist/{cmid}/stat/spotify?since={since}&fields=sp_monthly_listeners
```

**Top 10 countries:**
```
GET /artist/{cmid}/where-people-listen?dsps=spotify&latest=true&limit=10
```

**Active editorial playlists with reach:**
```
GET /artist/{cmid}/playlists?type=editorial&status=current&limit=50
# Sum sp_followers of all returned playlists = total editorial reach
```

**Playlist adds in last 30 days:**
```
GET /artist/{cmid}/playlists?type=editorial&since={30_days_ago}
```

**Week-over-week growth:**
```
GET /artist/{cmid}/stat/spotify?since={7_days_ago}&until={today}
# Compare sp_monthly_listeners[0] vs sp_monthly_listeners[-1]
```

---

## Rate Limits

- Rate limits vary by plan tier
- Standard: ~200 requests/minute
- Use caching for repeated lookups (same artist, same date range)
- Space out bulk queries with short delays

---

## Data Freshness

- Streaming stats: 24-48 hour delay from platforms
- Playlist data: updated daily
- Social stats: 24-48 hour delay
- Historical data: goes back 3+ years for most metrics

---

## Setup

1. Create a Chartmetric account at app.chartmetric.com
2. Go to Account Settings → API
3. Generate a refresh token
4. Store in `.agents/chartmetric-config.md`:
   - `refresh_token: YOUR_TOKEN`
   - Chartmetric artist IDs for your roster
5. Find artist IDs by searching at app.chartmetric.com and noting the number in the URL

---

## Error Handling

| Status | Meaning | Action |
|--------|---------|--------|
| 200 | Success | — |
| 401 | Token expired | Refresh token and retry |
| 404 | Artist/resource not found | Verify cmid is correct |
| 429 | Rate limited | Wait and retry with backoff |
| 500 | Server error | Retry once; log if persistent |
