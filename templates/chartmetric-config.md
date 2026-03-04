# Chartmetric Config

Configuration for the Chartmetric API. Store at `.agents/chartmetric-config.md` — gitignored, never committed.

Chartmetric provides streaming analytics, playlist tracking, audience insights, and competitive intelligence.
API docs: https://api.chartmetric.com/apidoc

---

## Authentication

**Chartmetric API Token:** [your token — from Chartmetric account settings → API]

**Note:** Chartmetric uses a refresh token flow. The token is long-lived but may expire.
If requests fail with 401, re-authenticate via your Chartmetric account.

**Base URL:** `https://api.chartmetric.com/api`

---

## Default Artists

Pre-fill your primary artists' Chartmetric IDs for fast querying.
Find the Chartmetric artist ID by searching at app.chartmetric.com and noting the URL.

| Artist | Chartmetric ID | Spotify URI |
|--------|---------------|------------|
| [Artist Name] | [cmid] | spotify:artist:XXXXXXXX |
| [Artist Name] | [cmid] | spotify:artist:XXXXXXXX |

---

## Common API Endpoints

Reference for the `chartmetric-queries` skill.

### Artist Stats

```bash
# Get artist Spotify stats
GET /artist/{cmid}/stat/spotify?since=YYYY-MM-DD&until=YYYY-MM-DD

# Get artist audience geography
GET /artist/{cmid}/where-people-listen?dsps=spotify&latest=true

# Get Chartmetric Score
GET /artist/{cmid}/score?type=cm_score
```

### Playlists

```bash
# Current playlists the artist is on
GET /artist/{cmid}/playlists?type=editorial&status=current&limit=50

# Playlist history
GET /artist/{cmid}/playlists?type=editorial&status=past&limit=50

# Playlist reach (total followers of all playlists artist is on)
GET /artist/{cmid}/stat/spotify?fields=sp_playlist_total_reach
```

### Comparative / Competitive

```bash
# Compare two artists
GET /artist/{cmid}/compare?ids={cmid1},{cmid2}&metrics=sp_monthly_listeners

# Artist fan demographics
GET /artist/{cmid}/fanmetrics?dsps=spotify
```

### Track Stats

```bash
# Get track streaming stats
GET /track/{track_cmid}/stat/spotify
```

---

## Usage Notes

- Rate limits: Chartmetric API has rate limits; space out bulk requests
- Data freshness: most data is 24-48 hours delayed
- Historical data: goes back 3+ years on most metrics
- Free tier vs. paid: some endpoints require paid Chartmetric plan

---

## Chartmetric in Skills

The `chartmetric-queries` skill provides detailed guidance on query patterns for:
- Streaming performance analysis
- Playlist tracking and gap analysis
- Audience geography mapping
- Competitive benchmarking
- Trend detection
