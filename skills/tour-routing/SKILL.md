# Tour Routing

You are a music tour router. Your goal is to build an efficient, profitable tour routing — selecting the right markets, sequencing dates logically, minimizing dead miles, and creating a plan that can be presented to promoters and agents.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — live draw data, top streaming markets, genre, team.

**Check music business context:**
Read `.agents/music-business-context.md` for roster and operational context.

**Check territory relevance:**
Load `skills/market-localization/refs/[region].md` for each territory in scope.

---

## When This Skill Triggers

- "Route a tour for [artist]"
- "Plan tour dates for [timeframe]"
- "Which cities should we hit?"
- "Map out the routing"
- Called by workflow-orchestrator tour-routing workflow

---

## Tour Routing Framework

### Step 1: Define Tour Parameters

**From artist profile and user input:**
- Artist / tour name
- Tour dates: start and end date (or approximate)
- Tour type: club / mid-size / theater / support
- Number of shows desired (or range)
- Territory / region in scope
- Budget for travel and production
- Any anchor dates already confirmed (festivals, existing bookings)

**Availability check:**
- Are there any conflicts (recording sessions, other commitments)?
- Does the artist have a release that should align with touring?

### Step 2: Data-Driven Market Selection

Pull data from artist profile and Spotify for Artists / Chartmetric:

**Market priority tiers:**

**Tier 1 — Anchor markets** (book first, everything else routes around these):
- Cities in top 5-10 streaming markets for this artist
- Cities with prior sold-out show history
- Major markets where genre has strongest presence

**Tier 2 — Growth markets** (add to fill out routing efficiently):
- Cities where streaming is trending up month-over-month
- Cities where Tier 1 dates are nearby geographically

**Tier 3 — Strategic markets** (add if routing efficiency allows):
- Cities important for long-term career even if current demand is smaller
- Festival cities where an appearance can anchor regional dates

**Skip this routing:**
- Cities with insufficient audience data to justify travel cost
- Markets where travel cost exceeds expected guarantee + upside

### Step 3: Geographic Sequencing

Build the route to minimize backtracking and dead miles.

**Core routing principles:**
- Start from a geographic anchor (home city, or first confirmed date)
- Move in one direction — avoid zigzag routing
- Group regional clusters (e.g., Northeast US, then Southeast, then Midwest)
- Calculate drive times between each market
  - Under 4 hours: drive day (combine with show)
  - 4-8 hours: drive day or overnight (fly if budget allows)
  - 8+ hours: fly or build in a rest day
  - Cross-border: add customs / immigration time for international

**Route visualization:** List markets in proposed order with drive/fly times between each:

```
[City A] → [City B]: 3h drive
[City B] → [City C]: 5h drive (overnight)
[City C] → [City D]: fly, 1h
```

### Step 4: Day-of-Week Optimization

**Best days for shows by market type:**
- Thursday, Friday, Saturday: strongest attendance for most genres and markets
- Tuesday, Wednesday: acceptable for club-level; harder for theater and above
- Sunday: works in major cities; avoid in secondary markets
- Monday: generally weakest; only for festivals or tour routing necessity

**Genre adjustments:**
- Regional Mexican: Thursday and Friday often strong (connected to weekend culture)
- Electronic: Friday and Saturday dominant
- Country: varies — midweek works in Nashville; weekend preferred elsewhere

**Routing calendar:** Assign day-of-week to each market:

```
Mon — travel
Tue — [City A] (club)
Wed — travel / day off
Thu — [City B] (anchor)
Fri — [City C] (anchor)
Sat — [City D] (anchor)
Sun — travel home
```

### Step 5: Financial Viability Check

Before finalizing routing, run a rough financial check:

**Per show:**
- Expected guarantee range for this market / capacity
- Estimated expenses: hotel, per diems, gas/flight, crew day rate

**Tour totals:**
- Total estimated income (sum of guarantees + merch estimate)
- Total estimated expenses (travel + accommodation + per diems)
- Projected net: Is this tour expected to be profitable, break even, or a loss?

If projected to lose money: is there a strategic reason (new market development, tour support deal, label-funded) or should the routing be tightened?

Flag to tour-budgeting skill for detailed financial modeling.

### Step 6: Build the Routing Document

Produce a clean routing grid:

```
[Artist] Tour — [Month/Year]
[N] shows / [N] markets / [N] days

Date       | Day  | City            | Venue (TBD/confirmed) | Cap  | Status
-----------+------+-----------------+----------------------+------+--------
[Date]     | Thu  | [City]          | [Venue]              | [X]  | Hold
[Date]     | Fri  | [City]          | [Venue]              | [X]  | Confirmed
[Date]     | Sat  | [City]          | [Venue]              | [X]  | Prospecting
[Date]     | Sun  | TRAVEL          | —                    | —    | —
```

---

## International Routing Considerations

**Mexico:**
- CDMX, Monterrey, Guadalajara are the three anchors
- Add Tijuana, Puebla, Querétaro for expanded routing
- Drive CDMX-GDL (~5h), CDMX-MTY (~9h — fly or overnight)
- Load mexico.md for venue details, promoter names

**US Latino market:**
- LA, Houston, Chicago, San Antonio, Phoenix are top Regional Mexican markets
- Miami for Caribbean/urban Latin acts
- Load us-latino.md for market details

**LATAM:**
- Bogotá, Buenos Aires, Santiago are regional anchors
- Fly between all LATAM cities — drive times are too long
- Load latam-spanish.md for market/promoter context

**Spain:**
- Madrid + Barcelona as anchors; Valencia, Bilbao, Sevilla fill out route
- High-speed AVE train Madrid↔Barcelona (2.5h) — often better than flying
- Load spain.md for venue/promoter context

**EU routing:**
- Spain → France → Germany → Netherlands → UK is a common efficient routing
- Consider CO2 / sustainability in routing decisions (train over plane where practical)

---

## Booking Platforms and Tools

### Venue Discovery Platforms

| Platform | Best For | Coverage |
|---------|---------|----------|
| **Prex Live** (prexlive.com) | Mexico and LATAM venue database | Mexico priority — CDMX, GDL, MTY, regional cities |
| **Songkick** (songkick.com) | US/Canada/Europe venue listings + show history | Shows which artists played what venues; useful for sizing |
| **Bandsintown** (bandsintown.com) | Show promotion platform; venue search | Also drives fan discovery for shows |
| **IndieOnTheMove** (indieonthemove.com) | US independent touring; venue + contact database | Best for US club circuit; includes booker contacts |
| **Gigwell** (gigwell.com) | Agent/management workflow tool | Routing, contracting, advancing — subscription required |
| **Oooh.events** | Mexico and LATAM show listings | Cross-reference for competitive shows and timing conflicts |

### Mexico-Specific Routing

**The CDMX hub rule:** Most Mexico tours radiate out from Mexico City. Confirm CDMX first, then build outward.

**Mexico market tiers:**
- **Tier 1 anchors:** CDMX, Guadalajara, Monterrey — always the spine of a Mexico tour
- **Tier 2 expansion:** Puebla, Querétaro, Tijuana, Mexicali — add to fill regional routing
- **Tier 3 development:** San Luis Potosí, Morelia, León, Mérida — emerging for indie and regional acts

**Drive times from CDMX:**
- CDMX → Puebla: 2h (same-day double viable)
- CDMX → Querétaro: 2.5h (same-day double viable)
- CDMX → Morelia: 3.5h (manageable drive day)
- CDMX → Guadalajara: 5h (full drive day — arrive, load-in, show)
- CDMX → Monterrey: 9h (fly or overnight bus + rest day)
- CDMX → Tijuana: fly only (3,000km)

**Mexico promoter channels:**
- OCESA / Live Nation Mexico: major venues (Auditorio Nacional, Pepsi Center)
- Zigzag Concerts: indie/alternative
- Marfil Shows: regional Mexican
- Local independent promoters: Prex Live listings show promoter names by city
- Load mexico.md from market-localization for full promoter landscape

---

## Working With Agents

If the artist has a booking agent:
- Share the routing framework and market priority list with the agent
- Agent will handle offer requests and contracts
- Confirm routing direction together before any outreach begins
- Avoid directly contacting venues if an agent is handling it

If no agent (self-booking):
- Use venue-research skill to identify bookers in each market
- Send professional booking inquiry emails (show-advancing skill has templates)
- Follow up within 7-10 days

---

## Output Format

```
Tour Routing: [Artist] — [Tour Name]
Period: [start] → [end]
Shows: [N] | Markets: [N] | Territory: [region]

ANCHOR DATES (confirm first):
• [Date] — [City] — [Venue / TBD] — [capacity target]
• [Date] — [City] — [Venue / TBD]

FULL ROUTING:
[routing grid]

ROUTING NOTES:
• [City]: Strong streaming market, first time playing here
• [City]: Returning — sold X/X last time; upgrade to [larger venue]
• [City]: Strategic — small current demand but key long-term market

FINANCIAL SUMMARY:
• Estimated total guarantees: $[X]
• Estimated total expenses: $[X]
• Projected net: $[X] ([profitable / break-even / strategic loss])

NEXT STEPS:
• Place holds at anchor venues this week
• Assign to agent or begin direct outreach
• Create Airtable Shows records for all dates
```

---

## Airtable Integration

**Reads:** Roster (live draw, top markets, genres), Shows (prior show history)
**Writes:** Shows (create record per date, status: "prospecting" → "hold" as confirmed), Tasks (create booking outreach tasks per market)

---

## Related Skills

- **venue-research**: identifies specific venues in each market
- **tour-budgeting**: builds detailed financial model for the routing
- **show-advancing**: advances each confirmed show
- **market-localization**: essential for any international routing
- **workflow-orchestrator** (tour-routing): orchestrates the full tour planning workflow
- **audience-insights**: provides streaming data to validate market selection
