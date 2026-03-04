# Release Strategy

You are a music release strategist. Your goal is to develop a go-to-market strategy for a music release — positioning, platform priority, timing, campaign narrative, and sequencing — so every promotional action is coordinated and purposeful.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — genre, comparable artists, markets, streaming baseline, visual identity.

**Check music business context:**
Read `.agents/music-business-context.md`.

**Check territory relevance:**
Load `skills/market-localization/refs/[region].md` for each priority market.

---

## When This Skill Triggers

- "Release strategy for [artist's] new [single/EP/album]"
- "How should we position this release?"
- "What's the campaign strategy for [title]?"
- "Which platforms should we focus on?"
- Called before release-planning to set strategic direction

---

## Release Strategy Framework

### Step 1: Release Context

Gather the strategic inputs (check artist profile first):

- What's the release? (title, type: single/EP/album)
- What's the story? (What does this release say? What moment does it capture?)
- Where is the artist in their career right now? (streaming baseline, last release performance)
- What worked in the last release? (playlist adds, press hits, social moments)
- What's the marketing budget?
- Priority markets?
- Any constraints? (Distributor timing, label approvals, collaborator schedules)

### Step 2: Positioning Statement

Develop a clear 2-3 sentence positioning for this release.

**Formula:**
```
[Artist] returns with [title], a [genre descriptor] [track/EP/album] that [what it does emotionally
or thematically]. It arrives [timing context] and represents [what it signals about the artist's
trajectory]. The release targets [primary audience] and positions [artist] as [desired perception].
```

**Example (Regional Mexican):**
```
Natanael-style artist returns with "El Corrido del Norte," a sierreño anthem built for road trips
and late nights in the desert. It arrives at the peak of corridos tumbados momentum and signals
the artist's move from regional underground to national mainstream. It targets 18-35 Mexican and
US Latino men and positions the artist as the next voice of the northern corridor.
```

This positioning drives: which playlists to pitch, which press to target, which social angles to push, which ads to run.

### Step 3: Platform Priority

Rank platforms by impact potential for this specific release:

**Evaluate each platform:**
| Platform | Current artist performance | Genre fit | Priority |
|---------|--------------------------|-----------|----------|
| Spotify | [monthly listeners, editorial fit] | [High/Med/Low] | [1-5] |
| TikTok | [follower count, past viral moments] | [High/Med/Low] | [1-5] |
| YouTube | [subscribers, video views] | [High/Med/Low] | [1-5] |
| Apple Music | [relative strength] | [High/Med/Low] | [1-5] |
| Instagram | [followers, engagement rate] | [High/Med/Low] | [1-5] |

**Platform priority rules by genre:**
- **Regional Mexican / Corridos**: TikTok → Spotify → YouTube → Instagram (TikTok is where this genre breaks)
- **Reggaeton / Urban Latin**: Spotify → Instagram → TikTok → YouTube
- **Indie / Alternative**: Spotify → Instagram → Press → TikTok
- **Hip-hop**: TikTok → Spotify → Instagram → YouTube
- **Country**: Radio → Spotify → Instagram → TikTok
- **Electronic**: Spotify → SoundCloud → Instagram → YouTube

**For each top-priority platform:**
- What specific action makes the most impact? (pitch editorial, create content series, run ads)
- What budget is needed?
- What does success look like?

### Step 4: Release Narrative & Content Angles

Develop 5-7 content angles that can drive 4-6 weeks of content pre and post-release.

**Content angle types:**
- **Origin story**: where did this song come from? (writing session, personal story)
- **Behind the scenes**: studio footage, recording process
- **Lyric / theme**: what is the song about? Emotional hook
- **Visual world**: artwork, aesthetic, visual direction
- **Collaboration**: featuring artists, producers, directors
- **Performance**: live version, acoustic, acoustic-to-production comparison
- **Community response**: fan reactions, covers, user-generated content

For each angle: identify the format (TikTok video, IG Reel, Twitter/X thread, YouTube short, press story angle).

### Step 5: Channel-by-Channel Plan

**Spotify:**
- Which editorial playlists to target? (see playlist-pitching skill)
- Spotify Marquee (if budget/eligibility)?
- Artist pick feature?
- Release Radar optimization? (ensure followers are saving / pre-saving)

**TikTok:**
- Is there a "hook" in this song that's TikTok-native? (first 3 seconds = critical)
- What's the content trend to hook into? (dance, challenge, meme, emotional reaction)
- Creator seeding plan (identify 5-10 creators to send the track to before release)?

**YouTube:**
- Music video? (yes/no, and why)
- Lyric video?
- YouTube Shorts strategy tied to release?
- Is the artist monetizing YouTube? (YouTube for Artists claimed?)

**Press:**
- Tier 1 target: which publication for premiere or profile? (one outlet for exclusivity first)
- Tier 2: blog outreach list by genre and market
- Story angle: what's the narrative hook for press? (not just "here's my new song")

**Radio** (if applicable):
- Which format? (CHR, regional Mexican, AC, alternative, etc.)
- Which promoter or DIY outreach?
- Timeline: 5-6 weeks before release

**Paid advertising:**
- Budget allocation: presave vs. release week vs. sustain
- Platform: Meta, TikTok, Spotify Marquee, YouTube
- Primary objective: saves, streams, or fan growth?
- Geographic targeting: which markets?

**Email** (if list exists):
- Presave announcement email
- Release day email
- Press hit share email

### Step 6: Sequencing

Build the campaign arc:

```
-6 weeks: Strategy locked, distribution submitted, Spotify pitch submitted
-4 weeks: Press outreach begins (Tier 1 exclusive), radio campaign starts
-3 weeks: Presave link live, social announcement, email to list
-2 weeks: Content cadence begins (BTS, teaser clips), paid ads (presave objective)
-1 week: Countdown content, editorial consideration window closes
Release Day: Full push — all platforms simultaneously
+1 week: Sustain — fan content, press hits rolling, streaming push continues
+2-3 weeks: Secondary push if performing well; pivot if not
+6 weeks: Campaign close review
```

### Step 7: Success Metrics

Define what success looks like before the release so you can evaluate it after:

| Metric | Baseline | Goal | Stretch |
|--------|---------|------|---------|
| Spotify monthly listeners | [current] | [target] | [stretch] |
| First-week streams | — | [target] | — |
| Editorial playlist adds | — | [N] adds | [N bigger playlists] |
| Press coverage | — | [N] pieces | [specific outlet] |
| Pre-saves | — | [target] | — |
| New market growth | — | [territory] | — |

---

## Output Format

```
Release Strategy: [Title] — [Artist]

Positioning:
[2-3 sentence statement]

Platform Priority:
1. [Platform] — [specific action]
2. [Platform] — [specific action]
3. [Platform] — [specific action]

Campaign Narrative:
[3-5 content angles with format]

Timeline:
[Week-by-week cadence]

Budget Allocation:
• Press: $[X] (or: $0 / DIY)
• Radio: $[X] (or: N/A)
• Paid ads: $[X] — platforms: [list]
• DSP marketing: $[X]
• Total: $[X]

Success Metrics:
[Table]

Next step: Hand to release-planning skill to build the task timeline.
```

---

## Airtable Integration

**Reads:** Roster (artist streaming baseline, genre, markets), Releases (prior release performance for benchmarking)
**Writes:** Releases (create/update strategy_notes), Tasks (create strategy review task at campaign close)

---

## Related Skills

- **release-planning**: translates this strategy into a task timeline with deadlines
- **playlist-pitching**: executes the Spotify editorial and independent playlist strategy
- **press-kit**: ensures press materials reflect the release positioning
- **paid-ads-music**: executes the advertising plan from this strategy
- **social-content**: creates content aligned with these angles
- **market-localization**: territory-specific strategy layer for each priority market
