# AGENTS.md — Music Business Skills

This file follows the AGENTS.md spec. It tells AI agents which skills are available, what they do, and when to use them.

---

## Foundation Skills

### environment-setup
**Description:** Interactive setup wizard for first-time configuration. Use when the user says "help me set up", "run setup", "configure my environment", "first time setup", "what's missing", or "check my setup". Walks through Node.js verification, local directory creation, MCP server installation, API key configuration, Airtable base setup, and environment verification. Idempotent — safe to re-run at any time.
**File:** `skills/environment-setup/SKILL.md`

### market-localization
**Description:** Territory-aware market intelligence for music business operations. NOT a standalone workflow — a foundation skill that other skills hook into. Use when any task involves a specific market or territory. Loads regional reference files on demand for: Mexico (deepest detail, top priority), US/Canada, US Latino (distinct from general US), LATAM Spanish, Brazil, Spain, Italy, Portugal, and Global. Trigger phrases: "in Mexico", "for Latin America", "touring Spain", "Brazilian market", "US Latino audience", "LATAM strategy."
**File:** `skills/market-localization/SKILL.md`
**Refs:** `skills/market-localization/refs/`

### workflow-orchestrator
**Description:** Sequences multi-skill, multi-step workflows for complex operations. Use when the user describes a goal that requires multiple skills in sequence: planning a release, routing a tour, running quarterly planning, refreshing data, or onboarding a new artist. Does NOT do the work itself — it sequences other skills and passes context between them. Trigger phrases: "plan the next release", "route a tour", "quarterly review", "onboard new artist", "data refresh", "full release campaign."
**File:** `skills/workflow-orchestrator/SKILL.md`
**Refs:** `skills/workflow-orchestrator/refs/`

---

## Phase 1 — Artist Management

### artist-vision
**Description:** Vision-to-roadmap backwards planning for artists. Use when the user states an ambitious goal for an artist and wants a concrete path to achieve it. Works with sparse artist data — even a name and genre is enough to start. Produces: vision classification, real-world gap analysis, backwards milestone roadmap, enriched artist narrative, and top 3 immediate priorities. Trigger phrases: "this artist should play Coachella", "I want [artist] to collaborate with [superstar]", "where should [artist] be in 3 years", "map out the path to [milestone]", "what would it take for [artist] to [goal]", "vision planning", "backwards plan from [goal]", "roadmap to [goal]". See also: artist-profile, release-strategy, workflow-orchestrator.
**File:** `skills/artist-vision/SKILL.md`
**Refs:** `skills/artist-vision/refs/`

### artist-profile
**Description:** Create and maintain structured artist profiles. Use when onboarding a new artist, updating artist information, or building context for other skills. Writes to Airtable Roster table and `.agents/artists/`. Trigger phrases: "create artist profile", "update artist info", "add artist to roster", "artist bio."
**File:** `skills/artist-profile/SKILL.md`

### release-planning
**Description:** Plan release timelines and coordinate teams around a music release. Use when setting a release date, building a release plan, or coordinating pre-save and pre-release campaigns. Integrates with workflow-orchestrator release-cycle. See also: release-strategy, distribution-setup. Trigger phrases: "plan a release", "release timeline", "release schedule", "drop date", "pre-save campaign."
**File:** `skills/release-planning/SKILL.md`

### royalty-tracking
**Description:** Track and reconcile royalty statements from distributors, PROs, and publishers. Use when reviewing statements, reconciling payments, or identifying discrepancies. Writes to Airtable. Trigger phrases: "royalty statement", "reconcile royalties", "track payments", "DistroKid report", "SoundExchange."
**File:** `skills/royalty-tracking/SKILL.md`

### contract-review
**Description:** Review music industry contracts and flag key terms, obligations, and risks. Use when reviewing booking contracts, distribution agreements, recording contracts, or publishing deals. Does not provide legal advice — flags issues for attorney review. Trigger phrases: "review contract", "check this agreement", "flag key terms", "what does this contract say."
**File:** `skills/contract-review/SKILL.md`

---

## Phase 2 — Booking & Touring

### venue-research
**Description:** Research and evaluate venues for booking. Use when scouting venues in a city, comparing capacity tiers, or building a venue list for a tour. Integrates with market-localization for territory-specific venue circuits. Trigger phrases: "find venues", "venue research", "where should we play", "venue list", "capacity 500-1000."
**File:** `skills/venue-research/SKILL.md`

### tour-routing
**Description:** Route tours efficiently by geography, logistics, and market priority. Use when planning a tour from scratch or optimizing an existing routing. Works with workflow-orchestrator tour-routing workflow. See also: venue-research, tour-budgeting. Trigger phrases: "route a tour", "tour routing", "plan tour dates", "optimize routing", "drive times."
**File:** `skills/tour-routing/SKILL.md`

### show-advancing
**Description:** Advance shows with venues and promoters. Use when gathering show details, confirming logistics, coordinating hospitality and production, or sending advance sheets. Writes to Airtable Shows table. Trigger phrases: "advance the show", "show advancing", "confirm venue details", "send advance", "hospitality rider."
**File:** `skills/show-advancing/SKILL.md`

### tour-budgeting
**Description:** Build and manage tour budgets. Use when creating a budget for a tour, updating actuals against projections, or projecting profitability. See also: tour-settlement. Trigger phrases: "tour budget", "budget the tour", "tour P&L", "tour financials", "will this tour make money."
**File:** `skills/tour-budgeting/SKILL.md`

### tour-settlement
**Description:** Settle shows and reconcile guarantees vs actuals. Use after a show or tour leg to process settlements, track door splits, and log final numbers to Airtable. See also: tour-budgeting. Trigger phrases: "settle the show", "tour settlement", "reconcile guarantee", "door split", "settlement sheet."
**File:** `skills/tour-settlement/SKILL.md`

---

## Phase 3 — Strategy

### release-strategy
**Description:** Develop go-to-market strategy for music releases. Use when planning campaign strategy, positioning, platform priority, timing, or sequencing. Integrates with market-localization for territory-specific strategy. See also: release-planning, release-marketing. Trigger phrases: "release strategy", "go-to-market", "campaign strategy", "how should we position", "which platforms to focus on."
**File:** `skills/release-strategy/SKILL.md`

### playlist-pitching
**Description:** Pitch music to editorial and independent playlists. Use when preparing Spotify editorial submissions (via Spotify for Artists), building an independent curator outreach list, or tracking placement progress. Integrates with market-localization for territory-specific playlist landscapes. Trigger phrases: "pitch playlists", "playlist submission", "curator outreach", "Spotify editorial pitch", "playlist placement."
**File:** `skills/playlist-pitching/SKILL.md`

### radio-promotion
**Description:** Plan and execute radio promotion campaigns. Use for college radio, commercial radio, or territory-specific radio campaigns. Integrates with market-localization for territory radio landscapes. Trigger phrases: "radio promotion", "radio campaign", "radio tracking", "college radio", "CMJ", "radio adds."
**File:** `skills/radio-promotion/SKILL.md`

---

## Phase 4 — Label & Distribution

### distribution-setup
**Description:** Set up and manage music distribution. Use when choosing a distributor, submitting a release for distribution, or troubleshooting distribution issues. See also: metadata-management, release-planning. Trigger phrases: "set up distribution", "submit to distributors", "distribution setup", "DistroKid", "TuneCore", "AWAL", "The Orchard."
**File:** `skills/distribution-setup/SKILL.md`

### metadata-management
**Description:** Ensure metadata accuracy across all streaming platforms. Use when auditing metadata, fixing errors, or preparing metadata for a new release. Writes to Airtable Catalog table. Trigger phrases: "fix metadata", "metadata audit", "ISRC", "UPC", "metadata management", "wrong credits."
**File:** `skills/metadata-management/SKILL.md`

### rights-management
**Description:** Track and manage rights, splits, and ownership across the catalog. Use when setting up splits, tracking rights holders, or auditing ownership documentation. Writes to Airtable Catalog table. Trigger phrases: "rights management", "ownership split", "rights holder", "split sheet", "who owns this."
**File:** `skills/rights-management/SKILL.md`

### sync-licensing
**Description:** Pursue and manage sync licensing placements. Use when pitching to music supervisors, tracking placements, or negotiating sync deals. Integrates with market-localization for territory-specific licensing landscape. Trigger phrases: "sync licensing", "music supervisor", "TV placement", "sync pitch", "licensing", "film and TV."
**File:** `skills/sync-licensing/SKILL.md`

### label-services
**Description:** Label operations including A&R tracking, marketing coordination, and financial management. Use when managing label-side operations for distributed or signed artists. Trigger phrases: "label operations", "label services", "A&R tracking", "label P&L", "label admin."
**File:** `skills/label-services/SKILL.md`

### release-marketing
**Description:** Execute release marketing campaigns across platforms. Use to coordinate DSP marketing, press, social, email, and paid ads around a release. See also: release-strategy, social-content, paid-ads-music. Trigger phrases: "release marketing", "market the release", "campaign execution", "promote the single", "promo plan."
**File:** `skills/release-marketing/SKILL.md`

---

## Phase 5 — Data Refresh & Automation

### data-refresh
**Description:** Automate data pulling from streaming platforms and sync to Airtable. Use on a recurring schedule (weekly/monthly) or when data is stale. See also: chartmetric-queries, airtable-sync. Trigger phrases: "refresh data", "update streaming stats", "pull latest numbers", "data refresh", "sync stats."
**File:** `skills/data-refresh/SKILL.md`

### chartmetric-queries
**Description:** Query and analyze Chartmetric API data for artist and catalog intelligence. Use when pulling streaming stats, playlist positions, audience data, or competitive intel from Chartmetric. Requires Chartmetric API access configured in `.agents/chartmetric-config.md`. Trigger phrases: "Chartmetric data", "playlist tracking", "streaming stats", "Chartmetric report", "artist rank."
**File:** `skills/chartmetric-queries/SKILL.md`

### audience-insights
**Description:** Analyze audience demographics, behavior, and geographic distribution. Use when building audience personas, identifying key markets, or analyzing fan behavior patterns. Integrates with market-localization. Trigger phrases: "audience insights", "fan demographics", "who is listening", "audience analysis", "top markets."
**File:** `skills/audience-insights/SKILL.md`

### competitive-analysis
**Description:** Competitive benchmarking and market positioning for artists. Use when analyzing similar artists, identifying market gaps, or benchmarking performance metrics. Trigger phrases: "competitive analysis", "compare to similar artists", "market positioning", "benchmarking", "how do we stack up."
**File:** `skills/competitive-analysis/SKILL.md`

---

## Phase 6 — Catalog

### catalog-audit
**Description:** Audit the music catalog for issues, gaps, and opportunities. Use when doing a full catalog review, identifying metadata errors, or finding monetization gaps. Reads from Airtable Catalog table. Trigger phrases: "catalog audit", "audit the catalog", "catalog review", "what's in the catalog", "catalog issues."
**File:** `skills/catalog-audit/SKILL.md`

### catalog-optimization
**Description:** Optimize existing catalog performance on streaming platforms. Use when improving algorithmic signals, updating metadata, or running catalog marketing campaigns. See also: catalog-audit, back-catalog-strategy. Trigger phrases: "catalog optimization", "improve catalog performance", "catalog marketing", "boost old songs."
**File:** `skills/catalog-optimization/SKILL.md`

### back-catalog-strategy
**Description:** Develop monetization strategy for back catalog. Use when planning catalog campaigns, anniversary releases, or licensing opportunities for older releases. Trigger phrases: "back catalog", "catalog strategy", "anniversary release", "monetize catalog", "reissue."
**File:** `skills/back-catalog-strategy/SKILL.md`

### sample-clearance
**Description:** Navigate the sample clearance process for recorded samples and interpolations. Use when identifying uncleared samples, initiating clearance requests, or tracking clearance status. Trigger phrases: "sample clearance", "clear the sample", "sample licensing", "interpolation clearance", "who do I contact."
**File:** `skills/sample-clearance/SKILL.md`

---

## Phase 7 — Content & Visual Assets

### social-content
**Description:** Create social media content for artists across all platforms. Use when writing captions, developing content angles, or creating platform-specific copy. See also: content-calendar, social-asset-gen. Trigger phrases: "social content", "write captions", "Instagram post", "content ideas", "TikTok script."
**File:** `skills/social-content/SKILL.md`

### content-calendar
**Description:** Plan and schedule content across platforms. Use when building a content calendar for a release cycle or ongoing social strategy. Integrates with Google Calendar. Trigger phrases: "content calendar", "schedule content", "posting schedule", "content plan", "when should we post."
**File:** `skills/content-calendar/SKILL.md`

### visual-identity
**Description:** Develop and maintain artist visual identity — colors, typography, imagery style, and brand language. Use when defining or refreshing visual direction. Feeds into social-asset-gen templates. Trigger phrases: "visual identity", "artist branding", "brand guidelines", "visual direction", "color palette."
**File:** `skills/visual-identity/SKILL.md`

### press-kit
**Description:** Create and update electronic press kits (EPKs). Use when building a press kit from scratch or updating for a new release. Outputs to Google Drive. Trigger phrases: "press kit", "EPK", "bio", "one-sheet", "media kit", "artist bio."
**File:** `skills/press-kit/SKILL.md`

### social-asset-gen
**Description:** Generate static social media assets at all platform sizes using AI image generation (mcp-image/Gemini) and HTML template + Puppeteer export. Use when creating visual assets for release announcements, tour dates, or promotional campaigns. Requires mcp-image MCP and Puppeteer. See platform-sizes.md for all dimensions. Trigger phrases: "create social assets", "generate images", "make an IG post", "create tour date graphic", "social media graphics."
**File:** `skills/social-asset-gen/SKILL.md`

---

## Phase 8 — Paid Ads

### paid-ads-music
**Description:** Plan and manage paid advertising campaigns for music across Meta, TikTok, YouTube, and Spotify. Use when setting up campaigns, defining targeting, or managing budget allocation. See also: ad-creative-music, campaign-analytics. Trigger phrases: "paid ads", "run ads", "Facebook ads", "TikTok ads", "Spotify ads", "ad campaign", "boost the post."
**File:** `skills/paid-ads-music/SKILL.md`

### ad-creative-music
**Description:** Create ad creative for music marketing campaigns — concepts, copy, and visual briefs. Works with social-asset-gen for visual output. Trigger phrases: "ad creative", "create ads", "ad copy", "ad visuals", "what should the ad say."
**File:** `skills/ad-creative-music/SKILL.md`

### campaign-analytics
**Description:** Analyze and optimize advertising campaign performance. Use when reviewing campaign metrics, making optimization decisions, or reporting on ad spend efficiency. Writes insights to Airtable Campaigns table. Trigger phrases: "campaign analytics", "ad performance", "ROAS", "optimize campaigns", "campaign report", "CPM", "cost per stream."
**File:** `skills/campaign-analytics/SKILL.md`

---

## Phase 9 — Community & Fan Relations

### fan-engagement
**Description:** Develop strategies for fan engagement and retention. Use when planning fan interaction campaigns, loyalty programs, or superfan initiatives. See also: community-building, email-marketing. Trigger phrases: "fan engagement", "engage fans", "superfan strategy", "fan retention", "how to connect with fans."
**File:** `skills/fan-engagement/SKILL.md`

### community-building
**Description:** Build and manage fan communities. Use when launching a Discord server, managing a fan club, or developing community strategy and moderation guidelines. Trigger phrases: "fan community", "Discord", "fan club", "build community", "online community."
**File:** `skills/community-building/SKILL.md`

### email-marketing
**Description:** Email marketing for artists and labels. Use when planning email campaigns, building subscriber lists, writing newsletters, or analyzing email performance. Trigger phrases: "email marketing", "newsletter", "email list", "email campaign", "Mailchimp", "Klaviyo."
**File:** `skills/email-marketing/SKILL.md`

### merch-strategy
**Description:** Plan and execute merchandise strategy. Use when developing a merch line, setting pricing strategy, managing tour merch, or planning a merch drop. Trigger phrases: "merch strategy", "merchandise", "merch drop", "tour merch", "what merch should we make."
**File:** `skills/merch-strategy/SKILL.md`

### streaming-analytics
**Description:** Deep streaming data analysis across Spotify, Apple Music, and other DSPs. Use when analyzing streaming performance, identifying trends, or preparing data-driven reports. Integrates with chartmetric-queries and audience-insights. Trigger phrases: "streaming analytics", "Spotify stats", "streaming performance", "DSP data", "monthly listeners."
**File:** `skills/streaming-analytics/SKILL.md`

---

## Phase 10 — Advanced Automation

### airtable-sync
**Description:** Keep Airtable in sync with external data sources. Use when automating data imports, syncing from distribution platforms, or keeping operational tables current. See also: data-refresh. Trigger phrases: "sync Airtable", "update Airtable", "import data", "Airtable automation", "keep data current."
**File:** `skills/airtable-sync/SKILL.md`

### release-checklist
**Description:** Automated release checklists with milestone gates and approval steps. Use when managing a release through pre-defined checkpoints and ensuring nothing is missed. Works with workflow-orchestrator release-cycle. Trigger phrases: "release checklist", "release gates", "what's left for the release", "release status", "is the release ready."
**File:** `skills/release-checklist/SKILL.md`

### reporting-automation
**Description:** Automated reporting and dashboard generation for recurring business reviews. Use when building weekly/monthly reports, creating performance dashboards, or automating data exports. Trigger phrases: "reporting", "automated report", "dashboard", "weekly report", "monthly summary", "performance report."
**File:** `skills/reporting-automation/SKILL.md`

### multi-artist-ops
**Description:** Manage operations across multiple artists simultaneously. Use when coordinating across a roster, comparing artist performance, prioritizing resources, or producing cross-roster reports. Reads from Airtable Roster table. Trigger phrases: "roster management", "multiple artists", "all artists", "roster overview", "cross-roster."
**File:** `skills/multi-artist-ops/SKILL.md`
