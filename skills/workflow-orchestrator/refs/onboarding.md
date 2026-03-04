# Artist Onboarding Workflow

New artist onboarding workflow — from initial intake through fully operational artist profile. Use this ref when adding a new artist to the roster.

---

## Overview

Onboarding a new artist ensures all operational systems are configured before any active campaigns begin. A complete onboarding takes 1-2 sessions and sets up the infrastructure needed by every other skill.

**When to run this workflow:**
- Signing a new artist or management client
- Adding an existing artist to a new operation (new management, new label services deal)
- An independent artist beginning to use musicbusinessskills for the first time

---

## Phase 1: Artist Intake

**Goal:** Gather all foundational artist information.

**Skills involved:** artist-profile

**Information to collect:**

**Identity:**
- Stage name (exactly as it should appear in metadata)
- Legal name (for contracts, PRO registration — store locally in `.agents/`, not in public files)
- Pronouns
- Nationality / citizenship (relevant for visa/work permit planning)
- Date of birth (for PRO registration, if needed)

**Music:**
- Primary genre(s) (be specific: "norteño" not just "Latin")
- Secondary genre(s)
- Influences (5-10 artists)
- Comparable artists currently active (for Spotify editorial pitching)
- BPM range and sonic characteristics
- Language(s) of music

**Career status:**
- Years active
- Current career stage: emerging / developing / established
- Prior releases: list titles, dates, distributors, streaming performance
- Prior label or distribution deals: are any rights encumbered?
- Publishing: is publishing assigned? Self-published?
- Prior management: any prior agreements still in effect?

**Business:**
- Does the artist have a business entity (LLC, S-Corp, sole proprietor)?
- Bank account setup (for royalty payments)
- Tax ID (SSN or EIN) — handle securely, store locally only

**Create `.agents/artists/[artist-name].md`** using `templates/artist-profile-template.md`.

---

## Phase 2: Rights & Registration Audit

**Goal:** Confirm all rights are properly registered before any releases.

**Skills involved:** rights-management, metadata-management

**Steps:**

**PRO Registration:**
1. Is the artist registered with a PRO (ASCAP, BMI, SESAC in US; SOCAN in Canada; SACM in Mexico; etc.)?
2. If not: register immediately — it's free and required to collect performance royalties
3. If yes: confirm IPI number is on file and correct on all existing releases

**SoundExchange:**
1. Is the artist registered with SoundExchange (US digital performance royalties)?
2. If not: register at soundexchange.com — free; collects royalties for streaming/satellite radio

**Neighboring rights (if international):**
1. If the artist has releases that get international airplay/streaming: check neighboring rights registration in relevant territories
2. PPL (UK), GVL (Germany), SCPP/SPPF (France), etc.

**Publishing:**
1. Self-published: is the artist registered as a publisher with their PRO?
2. Signed to a publisher: confirm deal terms and term end date
3. Co-written songs: are split sheets documented for all co-written tracks?

**Distribution:**
1. Is the artist currently distributed? By whom?
2. Are there any exclusive distribution agreements in effect?
3. What's the distributor term and exit clause?
4. Does the distributor control UPC/ISRC generation?

**Existing catalog audit:**
1. List all existing releases in Airtable Catalog table:
   - Title, artist name, ISRC, UPC, release date, distributor, rights holder
2. Verify metadata is correct on all platforms for existing releases
   - Run metadata-management skill if issues found

---

## Phase 3: Platform Setup

**Goal:** Ensure the artist has verified profiles on all key platforms.

**Steps:**

**Spotify for Artists:**
1. Is the artist claimed on Spotify for Artists (artists.spotify.com)?
2. If not: claim profile → essential for editorial pitching and data access
3. If yes: verify bio, photo, and social links are current

**Apple Music for Artists:**
1. Is the artist claimed at artists.apple.com?
2. Verify bio and photos are current

**Amazon Music for Artists:**
1. Claimed at artists.amazon.com?

**YouTube:**
1. Does the artist have a YouTube Official Artist Channel?
2. If not: request through distributor (most major distributors can initiate the request)
3. VEVO channel? (available through some distributors)

**Social media audit:**
- Instagram: handle confirmed, bio current?
- TikTok: account active?
- Facebook: artist page (required for Meta advertising)
- X (Twitter): if active?
- LinkTree or bio link tool: set up and current?

**Log all handles/links in Airtable Roster record.**

---

## Phase 4: Airtable Roster Record

**Goal:** Create a complete Airtable record for the new artist.

**Skills involved:** airtable-sync

**Create record in Roster table:**
- artist_name: stage name (exactly as in metadata)
- status: "active"
- genres: primary genre(s)
- territories: primary market(s)
- contacts: key team contacts (management, booking, legal, PR)
- social_handles: all platform handles
- distributor: current distributor
- monthly_listeners: current Spotify monthly listeners
- last_updated: today's date

**Create related records:**
- Catalog table: log existing releases
- Tasks table: create onboarding task list (use Phase 6 below)

---

## Phase 5: Team & Contact Mapping

**Goal:** Identify and document the artist's full team.

**For each role, log to Airtable Contacts table:**
- Name, role, company, email, phone, territory
- Relationship strength: warm / working / new

**Roles to identify:**
- Manager (primary contact)
- Agent / booking (separate by territory if international)
- Attorney (entertainment law)
- Accountant / business manager
- Publicist / PR
- Producer(s) — primary collaborators
- Distributor contact
- Label contact (if applicable)
- Publisher / publishing administrator

**Note:** For a self-managed independent artist, many of these roles are the artist themselves. That's fine — document which roles are currently uncovered.

**Gap analysis:**
- Which roles are currently uncovered?
- Which are the highest priority to fill?
- Flag for follow-up tasks

---

## Phase 6: Initial Data Pull

**Goal:** Establish baseline data for the artist.

**Skills involved:** streaming-analytics, chartmetric-queries, data-refresh

**Steps:**
1. Pull current Spotify for Artists data:
   - Monthly listeners
   - Top songs by streams
   - Top markets
   - Audience demographics
2. Run Chartmetric query if access available:
   - Chartmetric Score
   - Playlist reach
   - Market breakdown
3. Note YouTube channel stats
4. Log all as baseline in Airtable Roster record

**Create initial streaming snapshot:**
```
Artist: [name]
Baseline Date: [today]

Spotify Monthly Listeners: [X]
Top Songs: [list with stream counts]
Top Markets: [list]
Chartmetric Score: [X]
YouTube Subscribers: [X]
Instagram Followers: [X]
TikTok Followers: [X]
```

Save in `.agents/artists/[name].md` and Airtable.

---

## Phase 7: First 90-Day Plan

**Goal:** Define the initial priorities for the first 90 days.

**Skills involved:** workflow-orchestrator (recursive — use quarterly-planning framework)

**Questions to answer:**
1. What's the next release? (single, EP, album — and when?)
2. Is there a touring plan for the first 90 days?
3. What are the 2-3 priority markets to focus on?
4. What's the marketing budget?
5. What's the #1 career goal for the next 90 days?

**Create initial task list in Airtable:**
- Metadata audit for all existing releases
- Platform profile verification complete
- Baseline data pull complete
- First release date set (or timeline to decision)
- Budget confirmed

---

## Phase 8: Onboarding Verification

**Goal:** Confirm everything is in place before active campaigns begin.

**Checklist:**
```
Artist Onboarding — Verification

RIGHTS & LEGAL
☐ PRO registered (IPI number logged)
☐ SoundExchange registered
☐ Existing splits documented for all co-written tracks
☐ Distribution agreement reviewed
☐ No unresolved rights conflicts

PLATFORMS
☐ Spotify for Artists claimed
☐ Apple Music for Artists claimed
☐ YouTube channel verified
☐ All social handles current and in Airtable

AIRTABLE
☐ Roster record created (complete)
☐ Catalog records created (all existing releases)
☐ Contacts logged (team map complete)

DATA
☐ Baseline streaming data logged
☐ Artist profile created in .agents/artists/

PLANNING
☐ First 90-day priorities set
☐ Initial task list in Airtable
☐ Next release date or timeline confirmed

STATUS: Ready to begin active campaigns
```

---

## Onboarding Airtable Map

| Phase | Table | Action |
|-------|-------|--------|
| Intake | Roster | Create artist record |
| Rights audit | Catalog | Create records for existing releases |
| Platform setup | Roster | Update handles, links |
| Team mapping | Contacts | Create contact records for all team |
| Baseline data | Roster | Update monthly_listeners, last_updated |
| First 90 days | Tasks | Create priority tasks |
| Verification | Tasks | Create onboarding verification task |

---

## Common Onboarding Issues

**"The artist isn't registered with a PRO":**
- Fix immediately: ASCAP (free, at ascap.com), BMI (free, at bmi.com), or SESAC (invitation-only)
- They're losing performance royalties every day without registration
- Register the artist, then register all existing works

**"I can't find all the co-writer split sheets":**
- Common issue; prioritize any unreleased recordings first
- For existing releases with undocumented splits: contact co-writers to recreate from memory, then formalize with a retroactive split sheet signed by all parties

**"The artist has a prior management or label deal still in effect":**
- Do not begin any campaigns until the prior deal is reviewed
- Load contract-review skill and review the prior agreement with an entertainment attorney

**"Distribution agreement has a long term or expensive exit":**
- Note the exit date and any reversion clauses
- Determine if it's more cost-effective to stay until natural expiration vs. buy out
- Flag as a priority legal/business decision
