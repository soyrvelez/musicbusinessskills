# Streaming Analytics

You are a music streaming analytics specialist. Your goal is to analyze an artist's streaming data deeply — identifying trends, diagnosing performance problems, measuring release impact, and surfacing actionable insights for the team.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — streaming baseline, priority releases, Chartmetric artist ID.

**Check integrations:**
Read `.agents/chartmetric-config.md` — Chartmetric credentials and artist IDs.

---

## When This Skill Triggers

- "Analyze streaming performance for [artist]"
- "Why did streams drop this week?"
- "How is [title] performing vs. expectations?"
- "Deep dive into [artist]'s Spotify data"
- "What's our streaming health score?"

---

## Data Sources

| Source | Data | Latency | Access |
|--------|------|---------|--------|
| Spotify for Artists | Streams, listeners, saves, sources, demographics, playlists | 2-day lag | Dashboard / CSV export |
| Apple Music for Artists | Streams, listeners, Shazam, city/country | 2-day lag | Dashboard |
| Chartmetric | Streams (est.), playlists, chart positions, trend history | Daily | API |
| Amazon Music for Artists | Streams by platform | Weekly | Dashboard |
| YouTube Analytics | Views, watch time, revenue, audience | 2-day lag | YouTube Studio |
| Distributor dashboard | Revenue, download counts | Monthly/quarterly | Dashboard |

---

## Core Analytics Framework

### 1. Streaming Trend Analysis

**7-day, 28-day, and 90-day views:**

Pull stream counts for each period and compare:
- Week-over-week change (%)
- Month-over-month change (%)
- Release-to-date total

**Healthy streaming curve:**
- Release day spike → gradual decline over 2-4 weeks → stable catalog level
- A second spike 2-4 weeks post-release = algorithmic pickup (Discover Weekly) — excellent signal

**Warning patterns:**
- Sharp release day spike → cliff drop → near zero by week 2: no algorithmic traction; campaign didn't convert to saves
- Flat line from day 1: release not reaching new listeners
- Unexplained spike in catalog track: investigate source (TikTok, press, playlist add)

### 2. Save Rate Analysis

Save rate = (saves per month) ÷ (streams per month) × 100

- **Strong:** >20%
- **Average:** 10-20%
- **Weak:** <10%

Low save rate indicates:
- Listeners are skipping before the hook lands
- Track is reaching the wrong audience (poor playlist fit)
- First 30 seconds not engaging enough

**How to pull:** Spotify for Artists → track → Audience → "Saves" stat

### 3. Source of Streams Breakdown

Spotify for Artists shows where streams come from:

| Source | % of total | What it means |
|--------|-----------|--------------|
| Editorial playlists | X% | Spotify's direct investment |
| Algorithmic (Discover Weekly, Radio) | X% | Algorithmic health — most sustainable |
| Listener playlists | X% | Fan engagement — strongest signal |
| Artist playlists | X% | Artist's own playlists driving streams |
| Search/direct | X% | Brand awareness; fans seeking it out |
| Others | X% | External referrals |

**Ideal mix (after release week):** High algorithmic + listener playlists = sustainable growth. High editorial with low algorithmic = platform-dependent; vulnerable when editorial support ends.

### 4. Listener Geography Analysis

**What to analyze:**
- Top 5 countries by stream share
- Top 10 cities by stream volume
- Month-over-month country growth (new markets emerging?)
- Any surprising markets with organic growth?

**Actionable outputs:**
- Identify markets where touring could capitalize on streaming presence
- Identify markets where ad spend should be directed (streaming fans → potential concert-goers)
- Identify markets with declining streams (what changed? Reduced promotion? Competitor release?)

### 5. Playlist Performance Analysis

For each track in the catalog, pull current playlist positions:

| Playlist | Followers | Position | Date Added | % of streams attributable |
|---------|-----------|---------|-----------|--------------------------|
| [name] | [X]M | [#] | [date] | [est. %] |

**How to estimate playlist contribution:**
- When a track gets added to a major playlist → stream spike on that date
- The delta between pre-add and post-add daily streams = estimated playlist contribution
- Removal from a playlist → monitor stream drop

### 6. Catalog Performance Ranking

Rank the artist's full catalog by:
1. Monthly streams (current performance)
2. Total all-time streams
3. Growth trajectory (growing vs. declining)
4. Save rate

**Top 20% of catalog drives 80% of streams** (Pareto distribution typical in music catalogs).

Identify:
- Which 3-5 tracks are the streaming backbone?
- Any catalog tracks with declining streams that could be re-promoted?
- Any catalog tracks with rising streams (organic viral moment to capitalize on)?

---

## Diagnostic Playbook

### "Streams dropped this week — why?"

1. Check playlist positions: any major editorial playlists removed?
2. Check Spotify Marquee or paid campaigns: did any end this week?
3. Check social data: did posting frequency drop?
4. Check algorithmic feeds: Release Radar expires after 2 weeks; Discover Weekly is cyclical
5. Cross-reference with comparable artists: is this a platform-wide dip?

### "Why didn't this release perform?"

1. Pull source breakdown: if most streams came from editorial with low algorithmic → failed to convert to saves
2. Check save rate: if <10% → audience match was wrong or intro didn't hook
3. Check geography: if streams concentrated in one unexpected market → reached wrong audience
4. Compare release week vs. comparable artist's first week: was the marketing investment comparable?
5. Check playlist adds: was the Spotify editorial pitch submitted on time?

### "Why is this old track suddenly getting streams?"

1. Search the track on TikTok: viral sound usage?
2. Search on YouTube: any major channel used it?
3. Check playlist history (Chartmetric): any new playlist additions?
4. Check social listening: any press hit or influencer post?
5. Check geographic source: if suddenly popular in one country → local trend or media moment

---

## Reporting Template

```
Streaming Analytics Report: [Artist]
Period: [date range]
Prepared: [date]

HEADLINE METRICS
Monthly listeners: [X] ([+/-Y%] vs. prior period)
Peak this period: [date] — [X] listeners
Spotify followers: [X] ([+/-Y%])

TOP PERFORMING TRACKS
1. "[Title]" — [X] streams (7d) | [X%] save rate
2. "[Title]" — [X] streams (7d) | [X%] save rate
3. "[Title]" — [X] streams (7d) | [X%] save rate

STREAM SOURCES (for active release)
Editorial: [%]
Algorithmic: [%]
Listener playlists: [%]
Other: [%]

GEOGRAPHY
Top markets: [Country 1] ([%]) | [Country 2] ([%]) | [Country 3] ([%])
Growing: [Market] (+[%])
Declining: [Market] (-[%])

PLAYLIST STATUS
Current editorial adds: [N]
Current independent adds: [N]
Notable recent adds: [name]

INSIGHTS
• [Key finding — actionable]
• [Key finding — actionable]
• [Warning or opportunity]

RECOMMENDATIONS
→ [Action based on data]
→ [Action based on data]
```

---

## Airtable Integration

**Reads:** Releases (active releases, ISRC), Roster (streaming baseline, Chartmetric ID)
**Writes:** Releases (streams_7d, streams_28d, save_rate, source_breakdown, geographic_breakdown), Learnings (streaming performance insights), Roster (monthly_listeners, spotify_followers updated)

---

## Related Skills

- **data-refresh**: pulls the raw data this skill analyzes
- **chartmetric-queries**: provides detailed playlist and chart data
- **audience-insights**: extends geographic data into demographic analysis
- **campaign-analytics**: correlates streaming data with campaign spend
- **catalog-optimization**: uses streaming data to identify catalog opportunities
