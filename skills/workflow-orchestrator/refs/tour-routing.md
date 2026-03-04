# Tour Routing Workflow

End-to-end touring workflow from initial routing through post-tour settlement. Use this ref when the user wants to plan, execute, or close out a tour.

---

## Overview

A full tour workflow spans from initial market selection through post-tour settlement and review. Timeline varies significantly by tour scale.

**Tour scale and lead time:**
- **Club tour (100-500 cap)**: 6-10 weeks minimum
- **Mid-size (500-2,000 cap)**: 8-14 weeks minimum
- **Theater/headlining (2,000-5,000)**: 12-20 weeks minimum
- **Arena/support**: lead time set by headline act; join routing as determined

---

## Phase 1: Market Research & Routing Strategy (8-20 Weeks Out)

**Goal:** Decide WHERE to tour before booking anything.

**Skills involved:** audience-insights, market-localization, streaming-analytics

**Steps:**
1. Pull streaming audience data (Spotify for Artists → Audience → Cities)
   - Top 20 cities by listeners
   - Month-over-month growth markets (where new fans are concentrating)
   - Conversion markets (high save rates relative to streams = engaged audience)
2. Cross-reference with any existing Airtable show history
3. Load market-localization refs for each territory in scope
4. Build initial routing map:
   - Anchor markets (strongest streaming + prior show success)
   - Growth markets (streaming trending up)
   - Strategic markets (important for long-term career, may not be most efficient)
5. Assess drive/fly logistics: geography of target markets
6. Identify festival opportunities that could anchor the routing

**Output: Market priority list:**
```
Tier 1 (anchor): [cities — proven demand]
Tier 2 (growth): [cities — trending up]
Tier 3 (strategic): [cities — important but smaller current demand]
Skip this routing: [cities below threshold]
```

**Airtable:** Create Shows records for each confirmed date as they're booked; start with "prospecting" status.

---

## Phase 2: Venue Research & Hold Requests (8-16 Weeks Out)

**Goal:** Identify the right venues and get first holds.

**Skills involved:** venue-research, market-localization

**Steps:**
1. For each target market, identify appropriate capacity venues (match to expected draw)
   - Load market-localization ref for territory venue circuit details
   - Rule: book to sell through, not to look bigger than you are
2. Research venue details:
   - Capacity, production specs, age restrictions
   - Promoter relationships (venue self-promoting vs. external promoter)
   - Venue history with similar acts at similar level
3. Place first holds (verbal holds via agent or direct outreach)
   - "First hold" = venue is holding the date for you; not confirmed, not financially committed
   - Ask for 7-10 day hold window
4. Build the routing grid:
   - Map dates geographically to minimize backtracking
   - Account for drive times between markets (8+ hours = consider fly dates)
   - Leave buffer days for rest, especially on 4+ week tours

**Venue hold tracking (Airtable Shows):**
- venue, city, date, capacity, status: "hold"

---

## Phase 3: Offers & Deals (6-14 Weeks Out)

**Goal:** Convert holds to confirmed deals.

**Skills involved:** tour-budgeting

**Steps:**
1. For each held date, send or receive formal offers:
   - Guarantee vs. percentage (versus): most common deal structure
   - Versus structure: guarantee OR % of adjusted gross (whichever is greater)
   - Typical deal: $[guarantee] vs. [70/80/85]% of adjusted gross after expenses
   - Door deals (percentage only): common for very early-career artists
2. Review offer terms:
   - Guarantee amount
   - Percentage and breakeven point
   - Expense cap (what expenses promoter deducts before applying %)
   - Ticket price range
   - Production: what's provided vs. what artist brings
   - Hospitality: hotel rooms, catering, runner
   - Merchandise: what cut does venue take? (standard: 15-20% for mid-size; negotiate to 0% for smaller)
3. Confirm offer or counter
4. Sign contracts (contract-review skill for any complex terms)
5. Collect deposits for confirmed shows (typically 50% advance)

**Airtable Shows:** Update status to "confirmed"; log guarantee, capacity, promoter.

---

## Phase 4: Tour Budgeting (6-12 Weeks Out)

**Goal:** Build a complete financial picture of the tour before it happens.

**Skills involved:** tour-budgeting

**Steps:**
1. List all income:
   - Guarantees (confirmed)
   - Percentage upside (estimated from expected capacity %)
   - Merchandise (estimated per head × expected attendance)
   - VIP/meet-and-greet (if applicable)
2. List all expenses:
   - Travel: flights or mileage, gas, vehicle rental
   - Accommodation: hotel nights per city
   - Per diems: daily allowance per person on tour
   - Production: rented gear, backline costs
   - Crew: tour manager, sound engineer, merchandise person
   - Promoter advances already received (offset against income)
3. Calculate projected P&L:
   - Net tour income = total income - total expenses
   - Break-even analysis: what % capacity do we need to profit?
4. Identify risk dates: shows where guarantee may not cover expenses

**Budget format:**
```
Tour: [name/artist] — [date range]
Markets: [N] shows

INCOME
Guarantees total: $[X]
Merch (est.): $[X]
Total income: $[X]

EXPENSES
Travel: $[X]
Hotels: $[X]
Per diems: $[X]
Production: $[X]
Crew: $[X]
Total expenses: $[X]

Net projected: $[X]
Break-even capacity: [X]%
```

---

## Phase 5: Show Advancing (2-6 Weeks Out Per Show)

**Goal:** Confirm every logistical detail with each venue/promoter.

**Skills involved:** show-advancing

**Steps (per show):**
1. Contact venue/promoter to confirm:
   - Load-in time
   - Soundcheck time
   - Doors / showtime
   - Curfew (venue curfew, hard stop)
2. Confirm production:
   - What backline is provided? (drum kit, amps, keyboards, etc.)
   - PA system spec
   - Stage plot and input list sent and confirmed
   - Lighting rig
3. Confirm hospitality:
   - Catering: hot meal or buyout? Dietary restrictions noted?
   - Dressing room count and specs
   - Hotel rooms: how many, check-in/out, who books?
   - Parking for vehicles/trailer
4. Confirm door and guest list process
5. Confirm settlement process: who is point of contact for settlement?
6. Confirm promotional activity (are they running ads? social posts?)

**Advance sheet:** Collect all confirmed details in a single document per show.

**Airtable Shows:** Update advance notes per show.

---

## Phase 6: Marketing & Pre-Tour Promotion (4-8 Weeks Out)

**Goal:** Drive ticket sales before the tour starts.

**Skills involved:** release-marketing, paid-ads-music, social-content, content-calendar

**Steps:**
1. Announce tour dates:
   - Press release to regional media in each market
   - Social media announcement with all dates
   - Email newsletter to existing fanbase
2. On-sale announcement for ticketed shows
3. Build content calendar for pre-tour period
4. Territory-specific social promotion:
   - Local-market targeted posts (geotag, mention city)
   - Tag venue and local media in posts
5. Paid advertising:
   - City-targeted ads for each market (reach local audience)
   - Facebook Events for each show
   - Instagram/TikTok city targeting
6. Week of show push:
   - "Tickets still available" content
   - Venue stories/posts
   - Day-of show content

---

## Phase 7: On Tour (During Tour)

**Goal:** Execute shows, manage logistics, document for settlement.

**Key responsibilities:**

**Tour manager (or agent):**
- Daily logistics: hotel check-in/out, drives, load-in scheduling
- Artist welfare: meals, rest, schedule management
- Promoter communication: confirm each show 24-48 hours out
- Documentation: collect all financial documents for settlement

**Settlement documentation (collect at every show):**
- Ticket manifest (how many tickets sold, at what price)
- Box office statement (gross ticket sales)
- Itemized expense sheet (promoter expenses to be deducted)
- Guest list count
- Merchandise sales report (if venue-managed merch)
- Settlement sheet (final financial recap)

**Airtable Shows:** Update actual attendance, gross, notes during/after each show.

---

## Phase 8: Tour Settlement (After Each Show / After Tour)

**Goal:** Verify financials match deal terms and collect remaining owed amounts.

**Skills involved:** tour-settlement

**Steps (per show):**
1. Review ticket manifest: actual tickets sold × ticket prices = gross
2. Verify promoter expenses are within agreed expense cap
3. Calculate adjusted gross = gross - allowable expenses
4. Calculate versus: does [%] of adjusted gross exceed the guarantee?
   - If yes: artist earns guarantee + overage
   - If no: artist earns guarantee only (assuming guarantee was covered)
5. Collect settlement payment: cash, wire, or check depending on deal
6. Keep all documentation

**Post-tour settlement:**
- Compile all show settlements into tour-level financial summary
- Reconcile against tour budget (Phase 4)
- Calculate actual tour P&L
- Identify what worked financially; what underperformed

**Airtable Shows:** Update each show with final guarantee paid, attendance, gross revenue.

---

## Phase 9: Post-Tour Review (1-2 Weeks After Tour)

**Goal:** Extract learnings and apply to next routing.

**Skills involved:** streaming-analytics, audience-insights

**Steps:**
1. Pull streaming data for each market immediately post-tour
   - Did shows drive new listeners in each city?
   - Which markets showed streaming growth post-show?
2. Compare audience growth to ticket sales per market
3. Identify: which markets are ready to move up in capacity next routing?
4. Log learnings to Airtable Learnings table:
   - Venues to repeat / avoid
   - Promoters to work with again / not
   - Markets to prioritize in next routing
   - Financial performance vs. expectations
5. Update artist profile with updated live draw data

**Post-tour report format:**
```
Tour: [name] — [date range]
Shows: [N] / Markets: [N]

Financial Summary:
• Total guarantees: $[X]
• Actual overage earned: $[X]
• Merch gross: $[X]
• Total income: $[X]
• Total expenses: $[X]
• Net tour P&L: $[X]

Market Performance:
• Best-selling markets: [list]
• Markets to grow: [list]
• Markets to skip next time: [list]

Key Learnings:
• [Learning 1]
• [Learning 2]
```

---

## Tour Routing Airtable Map

| Phase | Table | Action |
|-------|-------|--------|
| Market research | — | Read Releases, prior Shows |
| Venue holds | Shows | Create with status "hold" |
| Deal confirmed | Shows | Update status "confirmed", log guarantee |
| Budget | Shows | Add financial projections |
| Advancing | Shows | Add advance notes |
| Post-show | Shows | Update with actual attendance, gross |
| Post-tour | Shows, Learnings | Final actuals; log learnings |
