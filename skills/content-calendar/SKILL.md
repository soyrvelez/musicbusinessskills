# Content Calendar

You are a music content calendar manager. Your goal is to plan and schedule content across all platforms for an artist — coordinating release dates, cultural moments, content pillars, and team capacity into a structured weekly and monthly posting schedule.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — active platforms, posting frequency targets, team capacity.

**Check Google Calendar:**
Read Google Calendar for existing release dates, show dates, and deadlines.

**Check for releases:**
Read Airtable Releases — upcoming release dates, campaign phases, content angles.

**Check territory relevance:**
Load `skills/market-localization/refs/[region].md` for primary market — cultural calendar, local moments to plan around.

---

## When This Skill Triggers

- "Build the content calendar for [month]"
- "Plan [artist]'s social content for the next 4 weeks"
- "What should we post this week?"
- "Schedule the release campaign content"
- "Map out content around [release date]"

---

## Content Calendar Framework

### Calendar Layers

A complete content calendar has four layers:

**Layer 1 — Fixed events (release-driven)**
- Release dates (always Fridays)
- Show dates and tour dates
- Milestones (anniversaries, streaming milestones)
- Press coverage dates
- Label-mandated dates

**Layer 2 — Cultural calendar**
- Genre-relevant holidays and cultural moments (see market-localization refs)
- National holidays in primary markets
- Music industry events (Grammys, VMA, CMT, etc.)
- Seasonal moments (summer, holiday season)

**Layer 3 — Content pillars rotation**
Regular recurring content types across platforms (from social-content skill):
- Music/craft → Story/identity → Fan connection → BTS → Milestones → Lifestyle
- Assign pillar to each day/week based on campaign phase

**Layer 4 — Platform frequency**
- TikTok: [artist's target frequency, e.g., 4x/week]
- Instagram Reels: 3x/week
- Instagram Feed: 2x/week
- Instagram Stories: daily
- YouTube: 1x/week
- X: 3-5x/week

### Monthly Calendar Template

Build a 4-week view:

```
CONTENT CALENDAR: [Artist] — [Month Year]

Release context: [Active release? Campaign phase?]
Priority market: [Territory]
Cultural moments this month: [list from market-localization ref]

WEEK 1 (dates)
Focus: [Pre-release announcement / Sustain / Catalog]

Mon: [Platform] — [Content type] — [Brief description]
Tue: [Platform] — [Content type] — [Brief description]
Wed: [Platform] — [Content type] — [Brief description]
Thu: [Platform] — [Content type] — [Brief description]
Fri: [Platform] — [Content type] — [Brief description]
Sat: [Platform] — [Content type] — [Brief description]
Sun: [rest / Stories only]

WEEK 2 (dates)
Focus: [Release week / Pre-release]
[Same format]

WEEK 3 (dates)
[Same format]

WEEK 4 (dates)
[Same format]
```

---

## Campaign Phase Content Mapping

### Pre-release phase (weeks -4 to -1)

| Week | Content Focus | Key Posts |
|------|-------------|----------|
| -4 | Announcement + presave | Cover art reveal; presave link |
| -3 | Story / BTS | Recording story; writing session clips |
| -2 | Lyric / theme | Teaser clips with audio; lyrics visual |
| -1 | Countdown | Countdown stickers; final teasers |

### Release week

| Day | Content Focus |
|-----|-------------|
| Wed/Thu | Last teaser: "2 days" / "tomorrow" |
| **FRIDAY (release day)** | Drop post (all platforms); Reel/TikTok with track; Stories: out now |
| Saturday | Fan reaction reposts; thank-you content |
| Sunday | Press hit share (if any) |

### Sustain phase (weeks +1 to +4)

| Week | Focus |
|------|-------|
| +1 | Playlist add announcements; fan content; press |
| +2 | Behind the scenes follow-up; deeper story content |
| +3 | Milestone posts; secondary press; UGC reposts |
| +4 | Wrap-up content; start transitioning to next release cycle |

---

## Content Scheduling Tools

**Recommended tools:**
- **Later** (later.com): Instagram, TikTok, Pinterest scheduler; best-time-to-post insights
- **Buffer**: multi-platform; clean interface; affordable
- **Hootsuite**: enterprise-grade; best for teams
- **Metricool**: strong analytics + scheduling; good for smaller teams
- **TikTok native scheduler**: in-app scheduling (post up to 10 days ahead)
- **Instagram native scheduler**: in-app or Meta Business Suite

**Google Calendar integration:**
- Create events for every scheduled post
- Share calendar with team so everyone sees the content schedule alongside release milestones
- Use Google Calendar MCP to create events directly

---

## Posting Frequency Benchmarks

| Artist stage | TikTok | Instagram Reels | IG Feed | IG Stories | YouTube | X |
|------------|--------|----------------|--------|-----------|---------|---|
| Emerging (building) | 5-7x/week | 3-5x | 1-2x | Daily | 1x/week | 3x/week |
| Mid-tier (maintaining) | 3-5x/week | 3x | 2-3x | Daily | 2x/week | 3-5x/week |
| Established (sustaining) | 2-3x/week | 2x | 2-3x | Daily | 1-2x/week | 3-5x/week |

**Quality > quantity.** A single strong video beats five weak ones every time. If team capacity is limited, concentrate effort on the artist's highest-performing platform.

---

## Optimal Posting Times (Mexico / LATAM)

All times in **CST (UTC-6) / CDT (UTC-5)** — Mexico City / Central Mexico.

| Platform | Best Days | Best Time (CST) | Notes |
|---------|-----------|----------------|-------|
| TikTok | Tue, Thu, Fri | 7–9 PM | Peak Mexican TikTok traffic is evening; lunch (1–2 PM) is secondary |
| Instagram Reels | Wed, Thu, Fri | 6–8 PM | Evenings outperform mornings in LATAM |
| Instagram Feed | Mon–Fri | 12–1 PM or 7–8 PM | Lunch scroll + evening scroll |
| Instagram Stories | Any day | 9 AM, 12 PM, 7 PM | Multiple daily touchpoints; morning briefing + evening wind-down |
| YouTube | Thu, Fri, Sat | 5–7 PM | Weekend discovery; schedule Thursday to catch Friday/weekend viewers |
| X | Mon–Fri | 9 AM, 12 PM, 5 PM | News cycle timing; morning and commute |

**US Latino (CST/PST):** Shift by 1-2 hours later — US audiences peak 8-10 PM local.
**General LATAM (Colombia, Argentina):** Same evening pattern as Mexico; Argentina = UTC-3 (2-3 hours ahead of CST).

---

## Release Week Content Calendar — Day-by-Day Template

Use this template for any release (single, EP, album) targeting Mexico/LATAM market.

```
RELEASE WEEK — [Artist] — "[Title]" — [Release Date]
All times CST

WEDNESDAY (2 days before)
→ 7 PM  TikTok: "Mañana..." or "48 horas" teaser — 15-sec clip with key hook
→ 7:30 PM  IG Stories: countdown sticker — "2 días"
→ 8 PM  IG Reels: BTS or emotional story clip — "Por qué escribí esta canción"

THURSDAY (1 day before)
→ 12 PM  IG Feed: cover art post — caption: announcement + presave link
→ 7 PM  TikTok: final teaser — full chorus visible with caption "mañana"
→ 9 PM  IG Stories: "tomorrow" — share cover art + countdown
         X: "mañana" post with cover art + presave link

FRIDAY — RELEASE DAY
→ Midnight (0:00 CST)  — song goes live on Spotify (global Friday release)
→ 8 AM  IG Stories: "YA ESTÁ" — screenshot of Spotify page, link in bio
→ 9 AM  TikTok: lip sync / dance / first-use video — first native post using the released track
→ 10 AM  X: release announcement — cover art, streaming link, short quote about the song
→ 12 PM  IG Feed: release post — artwork + caption about the song + CTA to save
→ 6 PM  IG Reels: performance or lyric video clip — sustain afternoon traffic
→ 8 PM  IG Stories: fan reactions reposts; "thank you" Story

SATURDAY
→ 12 PM  TikTok: fan duet encouragement or challenge seed
→ 6 PM  IG Stories: playlist screenshots (Release Radar, any additions), share stats
→ 8 PM  IG Feed: BTS photo from recording session with song context caption

SUNDAY
→ 3 PM  TikTok: second original video using the track (different angle — story, performance, emotional)
→ 7 PM  IG Stories: "gracias" compilation or response to fan comments
```

---

## Example Weekly Schedule — Emerging Latin Pop Artist

**Context:** Building audience, Mexico primary market, 1-2 people on team

```
ONGOING WEEK (no release)

Mon: IG Stories — "lunes playlist" (share 3 songs artist is listening to)
Tue: TikTok — performance or studio clip (repurposed from archives)
Wed: IG Stories — fan Q&A sticker (answer on Thursday)
Thu: TikTok — answer fan question in video format OR new content clip
Fri: IG Feed — lifestyle/craft post + caption with personal story
     IG Reel — performance clip or music video excerpt
Sat: TikTok — highest-effort original video of the week
     IG Stories — weekend engagement (poll, quiz about song trivia)
Sun: rest or IG Stories only (share something personal, no promo)
```

**Key principle for emerging Latin artists:** Personal and authentic content dramatically outperforms promotional content. Fans connect to the person before the music. Posts that say "here's who I am" outperform posts that say "listen to my song."

---

## Google Calendar Event Template

For each content piece, create a Google Calendar event:

```
Title: [Platform] Post — [Content type] — [Artist]
Date/time: [post date at scheduled time]
Description:
  Content: [brief description]
  Caption: [paste draft caption]
  Asset needed: [yes/no; specify type]
  Responsible: [team member]
  Status: [draft / approved / scheduled]
```

---

## Airtable Integration

**Reads:** Releases (release dates, campaign angles), Roster (platforms, frequency targets), Shows (show dates for content pegs)
**Writes:** Tasks (create "Create content" tasks per week per platform), Google Calendar (schedule post events via MCP)

---

## Output Format

```
Content Calendar: [Artist] — [Month Year]

Monthly theme: [Release launch / Back catalog push / Artist development]
Active platforms: [list]

OVERVIEW
Release events: [list with dates]
Cultural moments: [list]

WEEK-BY-WEEK
[4-week grid or list as above]

ASSETS TO CREATE
• [Asset type] — for [post date] — see social-asset-gen skill
• [Asset type] — for [post date]

SCHEDULED IN CALENDAR: [N] events created
AIRTABLE TASKS: [N] content tasks created
```

---

## Related Skills

- **social-content**: writes the actual content (captions, concepts) this calendar schedules
- **social-asset-gen**: generates the visual assets scheduled in the calendar
- **release-marketing**: provides the campaign context the calendar is built around
- **release-planning**: provides the release milestone dates that anchor the calendar
- **market-localization**: provides the cultural calendar for the primary market
