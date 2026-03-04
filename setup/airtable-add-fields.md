# Airtable — Fields to Add Manually

The Airtable MCP supports record operations only (read/write/update records). Field creation must be done in the Airtable web UI or via the REST API.

Add these 15 fields to base **appD0oAfcQEr0ypG9** to enable full skill data tracking.

---

## Releases Table (tblSNSATgTTXuj5Uf) — Add 9 Fields

In Airtable: open the Releases table → click **+** to add field

| Field Name | Type | Notes |
|-----------|------|-------|
| `streams_7d` | Number | 7-day stream count. Updated by data-refresh skill. |
| `streams_28d` | Number | 28-day stream count. Updated by data-refresh skill. |
| `save_rate` | Percent | Saves ÷ streams × 100. Benchmark: >3% is strong. |
| `peak_monthly_listeners` | Number | Peak ML during campaign period. |
| `total_streams_campaign_period` | Number | Total streams during active campaign window. |
| `source_breakdown` | Long text | e.g. "Editorial: 45% / Algorithmic: 30% / Listener playlists: 25%" |
| `geographic_breakdown` | Long text | Top countries + cities by stream share. |
| `playlist_positions` | Long text | Active playlist placements with name, followers, position, date added. |
| `revenue_mtd` | Currency | Estimated streaming revenue month-to-date (MXN). |

---

## Artistas Table (tblq3iKaVOLSB24HA) — Add 5 Fields

| Field Name | Type | Notes |
|-----------|------|-------|
| `spotify_followers` | Number | Spotify followers (≠ monthly listeners). |
| `youtube_subscribers` | Number | YouTube subscriber count. |
| `tiktok_followers` | Number | TikTok follower count. |
| `instagram_followers` | Number | Instagram follower count. |
| `facebook_page_likes` | Number | Facebook page likes. |

---

## Proyectos Table (tblS1XWeSHepTb6Vt) — Add 1 Field

*(Proyectos maps to Campaigns in the skill schema)*

| Field Name | Type | Notes |
|-----------|------|-------|
| `actual_results` | Long text | Campaign results summary: streams delta, save rate, CPM, ROAS, learnings. |

---

## After Adding Fields

Once fields are added, the following skills can write data end-to-end:
- **data-refresh** → writes `streams_7d`, `streams_28d`, `revenue_mtd` to Releases
- **streaming-analytics** → writes `source_breakdown`, `geographic_breakdown`, `playlist_positions`
- **campaign-analytics** → writes `actual_results`, `peak_monthly_listeners`, `total_streams_campaign_period`
- **data-refresh** → writes `spotify_followers`, `tiktok_followers`, `instagram_followers` to Artistas

## REST API Alternative

If you prefer to add fields programmatically, use the Airtable REST API:
```bash
curl -X POST "https://api.airtable.com/v0/meta/bases/appD0oAfcQEr0ypG9/tables/tblSNSATgTTXuj5Uf/fields" \
  -H "Authorization: Bearer YOUR_PERSONAL_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "streams_7d", "type": "number", "options": {"precision": 0}}'
```

Repeat for each field. Token needs `schema.bases:write` scope.
