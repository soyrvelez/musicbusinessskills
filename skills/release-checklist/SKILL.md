# Release Checklist

You are a release quality control specialist. Your goal is to run a gate-check before every release goes live — ensuring all critical delivery, promotional, and legal requirements have been met — so nothing falls through the cracks on release day.

---

## Context Loading

**Check for release:**
Read Airtable Releases record for this release — title, artist, release date, status, distributor.

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — distributor, PRO, publisher, prior release issues.

---

## When This Skill Triggers

- "Run the release checklist for [title]"
- "Is [release] ready to go live?"
- "Pre-release QC for [date]"
- "What's missing before we can release?"
- Called by workflow-orchestrator release-cycle workflow (pre-release gate)

---

## Release Checklist

### Gate 1: Audio and Assets (4-6 weeks before release)

**Audio delivery:**
- [ ] Final master WAV/AIFF delivered to distributor
- [ ] Clean version delivered (if track has explicit content)
- [ ] Radio edit delivered (if radio campaign planned)
- [ ] Audio passes QC: no clipping, distortion, silence artifacts
- [ ] File named correctly: `Artist_Title_master.wav`

**Artwork:**
- [ ] Cover art: 3000×3000 px minimum, JPEG or PNG, RGB color
- [ ] No URLs in artwork
- [ ] No explicit text if release is marked "clean"
- [ ] Artwork approved by artist / label

**Metadata:**
- [ ] Track title: correct, consistent capitalization
- [ ] Artist name: matches Spotify for Artists profile exactly
- [ ] Featuring artist credit format correct: "feat. [Name]" (parenthetical)
- [ ] Genre: primary and secondary selected accurately
- [ ] Explicit / clean flag: correct
- [ ] Language of lyrics: set
- [ ] Composer(s): full legal names entered
- [ ] PRO affiliation: entered for each composer
- [ ] Publisher: entered
- [ ] Copyright line: `℗ [Year] [Rights Holder]`
- [ ] Production line: `© [Year] [Rights Holder]`
- [ ] Release date: confirmed as a Friday

### Gate 2: Distribution Submission (3-4 weeks before release)

- [ ] Release submitted to distributor
- [ ] All platform delivery confirmed (Spotify, Apple Music, Amazon, YouTube Music, etc.)
- [ ] ISRC assigned — log in Airtable Catalog
- [ ] UPC assigned (for EP/album) — log in Airtable Releases
- [ ] YouTube Content ID enabled
- [ ] Expected live date confirmed with distributor

### Gate 3: Spotify for Artists Setup (3-4 weeks before release)

- [ ] Track appears in Spotify for Artists dashboard as "upcoming"
- [ ] Spotify editorial pitch submitted (minimum 7 days before release; ideal 21+ days)
- [ ] Pitch story written: genre, mood, style, 500-char story
- [ ] Artist bio updated (if outdated)
- [ ] Artist Pick ready to set to new release on release day

### Gate 4: Apple Music and Amazon (2-3 weeks before release)

- [ ] Apple Music for Artists submission made
- [ ] Amazon Music for Artists pitch submitted
- [ ] Pre-add link live on Apple Music (if available)

### Gate 5: Presave Setup (3 weeks before release)

- [ ] Presave landing page created (DistroKid HyperFollow, ToneDen, or smart link)
- [ ] Presave link live and tested (click it — does it work?)
- [ ] Email capture configured on presave page
- [ ] Announcement post published with presave link

### Gate 6: Rights and Legal (3-4 weeks before release)

- [ ] Song registered with PRO (ASCAP / BMI / SESAC / other)
- [ ] Song registered with MLC (US mechanical — themlc.com)
- [ ] All samples cleared (written licenses in hand) — or confirmed no samples
- [ ] Split sheet / collaboration agreement signed by all contributors
- [ ] Any required label approvals obtained

### Gate 7: Marketing and Promotion (2 weeks before release)

- [ ] Release strategy finalized (see release-strategy skill)
- [ ] Social content calendar built for release campaign
- [ ] Social assets created for all platforms (see social-asset-gen skill)
- [ ] Press kit / one-sheet updated with this release
- [ ] Press outreach started (or Tier 1 exclusive confirmed)
- [ ] Email to list drafted and scheduled for release day
- [ ] Paid ad campaigns built (if applicable)
- [ ] Independent curator outreach started (see playlist-pitching skill)
- [ ] Radio campaign initiated (if applicable)

### Gate 8: Release Week Readiness (1 week before release)

- [ ] Track confirmed live on Spotify (check via Spotify search or for Artists)
- [ ] Track confirmed live on Apple Music
- [ ] Track confirmed live on Amazon Music
- [ ] YouTube Music confirmed
- [ ] Smart link / link-in-bio updated with all streaming links
- [ ] Social posts scheduled for release day
- [ ] Email to list scheduled for release day morning
- [ ] Artist Pick on Spotify set to release

### Gate 9: Day-of Checklist (Release day)

- [ ] Verify live on Spotify, Apple Music, Amazon, YouTube Music
- [ ] Publish all social posts
- [ ] Send release day email to list
- [ ] Launch paid ads (if applicable)
- [ ] Set Artist Pick on Spotify for Artists
- [ ] Monitor for delivery issues (track not appearing, metadata errors)

---

## Checklist Status Reporting

Use this summary format in Airtable or for team review:

```
Release Checklist: [Title] — [Artist]
Release date: [date]
Checklist run: [date]

GATE STATUS
Gate 1 — Audio/Assets: ✅ Complete / ⚠️ [N] items outstanding / ❌ Blocked
Gate 2 — Distribution: ✅ / ⚠️ / ❌
Gate 3 — Spotify for Artists: ✅ / ⚠️ / ❌
Gate 4 — Apple/Amazon: ✅ / ⚠️ / ❌
Gate 5 — Presave: ✅ / ⚠️ / ❌
Gate 6 — Rights/Legal: ✅ / ⚠️ / ❌
Gate 7 — Marketing: ✅ / ⚠️ / ❌
Gate 8 — Week-before: ✅ / ⚠️ / ❌
Gate 9 — Day-of: ✅ / (pending)

OUTSTANDING ITEMS (blocking)
❌ [Item] — Owner: [person] — Due: [date]

OUTSTANDING ITEMS (non-blocking)
⚠️ [Item] — Owner: [person] — Due: [date]

RELEASE STATUS: GO / NOT YET READY
```

---

## Airtable Integration

**Reads:** Releases (title, release_date, distributor, metadata_status, rights_status), Catalog (isrc, pro_registered, sample_clearance)
**Writes:** Releases (checklist_status, checklist_run_date, blocking_issues), Tasks (create blocking issue tasks with owner and due date)

---

## Related Skills

- **distribution-setup**: handles Gate 2 execution
- **metadata-management**: ensures Gate 1 metadata compliance
- **rights-management**: ensures Gate 6 rights are clean
- **playlist-pitching**: executes Gate 3 Spotify pitch and Gate 7 curator outreach
- **release-planning**: creates the milestone schedule that these gates are built from
- **release-marketing**: executes Gate 7 marketing setup
