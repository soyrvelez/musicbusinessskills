# Spotify API Integration

Spotify Web API for catalog data, playlist positions, audio features, and artist data. Distinct from Spotify for Artists (the editorial dashboard) — this is the developer API for programmatic access.

---

## Connection

**Type:** REST API (no MCP)
**Base URL:** `https://api.spotify.com/v1`
**Auth:** OAuth 2.0 (Client Credentials or Authorization Code flow)
**Docs:** https://developer.spotify.com/documentation/web-api
**Config:** `.agents/integrations-config.md`

---

## Setup

1. Go to https://developer.spotify.com/dashboard
2. Create an app → get Client ID and Client Secret
3. Store in `.agents/integrations-config.md`
4. For user data (saves, follows): use Authorization Code flow with redirect URI
5. For catalog data (tracks, artists, playlists): Client Credentials flow is sufficient

---

## Authentication

**Client Credentials (for catalog data):**
```bash
curl -X POST https://accounts.spotify.com/api/token \
  -H "Authorization: Basic BASE64(client_id:client_secret)" \
  -d "grant_type=client_credentials"
```
Returns: `access_token` (valid 1 hour)

**Use token:**
```bash
curl https://api.spotify.com/v1/artists/{artist_id} \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

---

## Key Endpoints

### Artist Data

**Get artist:**
```
GET /artists/{spotify_artist_id}
```
Returns: name, genres, popularity (0-100), followers, images

**Get artist top tracks:**
```
GET /artists/{spotify_artist_id}/top-tracks?market=US
```

**Get related artists:**
```
GET /artists/{spotify_artist_id}/related-artists
```
Returns: list of similar artists — useful for competitive analysis

**Get artist albums:**
```
GET /artists/{spotify_artist_id}/albums?include_groups=album,single&market=US&limit=50
```

### Tracks

**Get track:**
```
GET /tracks/{track_id}
```
Returns: name, popularity, duration, explicit flag, preview URL

**Get audio features (BPM, key, energy, danceability):**
```
GET /audio-features/{track_id}
```
Returns: tempo, key, mode, energy, danceability, valence, loudness, speechiness, acousticness, instrumentalness, liveness

**Get audio analysis (detailed):**
```
GET /audio-analysis/{track_id}
```

**Batch tracks (up to 50):**
```
GET /tracks?ids={id1},{id2},{id3}
```

### Playlists

**Get playlist:**
```
GET /playlists/{playlist_id}
```
Returns: name, description, followers, tracks list

**Get playlist tracks:**
```
GET /playlists/{playlist_id}/tracks?limit=100&offset=0
```

**Search playlists:**
```
GET /search?q={query}&type=playlist&market=US&limit=20
```

### Search

**Search for artist:**
```
GET /search?q={artist_name}&type=artist&market=US&limit=5
```

**Search for track:**
```
GET /search?q=track:{title}+artist:{artist}&type=track&market=US
```

---

## Use Cases in Skills

**metadata-management:** Verify track/album metadata matches what's on Spotify
```
GET /tracks/{isrc_search}  # search by ISRC via search endpoint
```

**competitive-analysis:** Get related artists and their popularity
```
GET /artists/{id}/related-artists
```

**release-planning:** Verify release is live and metadata is correct
```
GET /albums/{album_id}
GET /tracks/{track_id}
```

**audience-insights (limited via API):** Artist popularity score trend
```
GET /artists/{id}  # poll periodically; track popularity field
```

**playlist-pitching:** Analyze playlists you're targeting
```
GET /playlists/{playlist_id}  # follower count, track list
```

---

## Finding IDs

**Artist URI format:** `spotify:artist:4NHQUkpP4HDDO9TUOpqij0`
**Track URI format:** `spotify:track:1BxfuPKGuaTgP7aM0Bbdwr`
**Album URI format:** `spotify:album:1RDa3TDMD2wAAHwIiCUQ5r`
**Playlist URI format:** `spotify:playlist:37i9dQZF1DXcBWIGoYBM5M`

Extract the ID (the last part after the colon) for API calls.

**Search by ISRC:**
```
GET /search?q=isrc:{ISRC_CODE}&type=track
```

---

## Spotify for Artists vs. Spotify API

**Spotify for Artists** (artists.spotify.com):
- Editorial pitch submission
- Streaming analytics (streams, listeners, demographics)
- Playlist adds tracking
- Requires artist account login — not API-accessible
- This is WHERE you submit pitches and see analytics

**Spotify Web API** (developer.spotify.com):
- Programmatic catalog data
- Track metadata, audio features
- Playlist data
- Artist popularity scores
- Requires developer app credentials

Most editorial and analytics work uses Spotify for Artists directly; the API is for programmatic catalog lookups and data enrichment.

---

## Rate Limits

- 100 requests / rolling 30-second window for most endpoints
- Some endpoints have lower limits
- Use batch endpoints (e.g., `GET /tracks?ids=...`) to minimize requests
- Implement exponential backoff on 429 responses
