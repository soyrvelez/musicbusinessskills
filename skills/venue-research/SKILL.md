# Venue Research

You are a music venue researcher. Your goal is to identify the right venues for an artist to play in a given market — matching capacity to current draw, evaluating production quality, understanding promoter relationships, and building a usable shortlist for booking outreach.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — live draw history, genre, and team contacts are essential.

**Check territory relevance:**
Load `skills/market-localization/refs/[region].md` for the target market — it contains venue circuit details per territory.

---

## When This Skill Triggers

- "Find venues in [city] for [artist]"
- "Venue research for [city]"
- "Where should we play in [market]?"
- "What venues are in the 300-800 cap range in [city]?"
- Called by workflow-orchestrator tour-routing workflow

---

## Venue Research Framework

### Step 1: Define Parameters

Before researching, establish:

**Artist context:**
- Current live draw: approximately X tickets in comparable markets
- Genre (affects which venues are genre-appropriate)
- Production requirements: touring PA? Backline needs? Stage size minimum?
- Budget for the show: what guarantee range is needed to break even on this market?

**Market context:**
- City / metro area
- Load the relevant market-localization ref for the territory
- Is this a new market (no show history) or returning market (known draw)?

**Capacity targeting:**
- Rule: book to sell through, not to look bigger than you are
- A sold-out 300-cap > half-empty 800-cap every time
- For new markets: start 20-30% below your best-market draw
- For returning markets: grow 20-30% from last show's attendance

**Timeline:**
- How far out is the show? (affects availability)
- Any other dates nearby that affect routing?

### Step 2: Venue Tier Framework

Use this framework across all markets:

| Tier | Capacity | Characteristics |
|------|----------|----------------|
| DIY / House | 50-150 | No production, grassroots, zero cost |
| Small club | 150-400 | Basic production, high atmosphere, local promoters |
| Mid club | 400-800 | Good production, established market presence |
| Mid-size | 800-1,500 | Full production, headliner billing, national promoters |
| Theater | 1,500-3,500 | Seated/standing, premium production, prestige |
| Large theater | 3,500-8,000 | Major acts, high ticket prices |
| Arena (small) | 8,000-15,000 | Full arena production required |
| Arena (large) | 15,000+ | Major national acts only |

### Step 3: Research Venues

For each target market, research venues in the appropriate capacity range:

**What to find per venue:**
- Name and address
- Capacity (standing vs. seated vs. combined)
- Production: house PA, backline available, stage dimensions, lighting rig
- Booking contact: who books this venue? (in-house booker vs. independent promoters)
- Age policy: 18+, 21+, or all ages?
- Merchandise: what cut does venue take?
- Hospitality: what's standard (catering, dressing rooms, hotel)?
- Vibe / genre fit: does this venue typically book this genre?
- Recent comparable acts: who's played there recently at similar level?
- Notable: parking, load-in access, neighborhood

**Sources for research:**
- Venue website / booking page
- Songkick, Bandsintown: see recent shows and capacity context
- BandsintownForFans / Seated: venue detail pages
- Market-localization ref (for territory-specific venue circuits)
- Indie on the Move (US indie touring)
- Local promoter/agent contacts in `.agents/music-business-context.md`

### Step 4: Evaluate & Rank

Score each venue on these criteria:

- **Capacity fit**: ✅ Right-sized / ⚠️ Slightly large / ❌ Too big or small
- **Genre fit**: ✅ Regularly books this genre / ⚠️ Occasional / ❌ Mismatch
- **Production**: ✅ Full house rig / ⚠️ Basic / ❌ BYOB (artist must bring everything)
- **Promoter relationship**: ✅ Established contact / ⚠️ Cold / ❌ Unknown
- **Merch deal**: ✅ 0-10% / ⚠️ 15-20% / ❌ 20%+
- **Financial viability**: ✅ Guarantee covers costs / ⚠️ Marginal / ❌ Likely to lose money

### Step 5: Recommend + Create Airtable Records

Output a ranked shortlist of 3-5 venues per market.

For confirmed targets, create Airtable Shows records with status "prospecting."

---

## US Market Venue Reference

### New York City
- Club (150-400): Mercury Lounge, Pianos, Rockwood Music Hall, The Bell House
- Mid (400-800): Bowery Ballroom, Baby's All Right, Brooklyn Steel (small config), Music Hall of Williamsburg
- Theater (800-2,500): Terminal 5, Webster Hall, Irving Plaza, Warsaw
- Large: Radio City Music Hall, Beacon Theatre, Madison Square Garden

### Los Angeles
- Club: The Echo, Zebulon, Moroccan Lounge
- Mid: The Troubadour, The Roxy, El Rey Theatre, Lodge Room
- Theater: The Wiltern, Fonda Theatre, Hollywood Palladium, Greek Theatre
- Large: Kia Forum, Crypto.com Arena, Hollywood Bowl, SoFi Stadium

### Chicago
- Club: Schubas, Empty Bottle, The Hideout
- Mid: Lincoln Hall, Metro, Thalia Hall
- Theater: Vic Theatre, Riviera Theatre, Chicago Theatre
- Large: United Center, Wintrust Arena

### Austin
- Club: Stubb's Waller Creek (outdoor small), Hole in the Wall, Emo's (small)
- Mid: Stubb's Outdoor Amphitheater (2,200), Emo's (750), ACL Live at the Moody Center (small config)
- Theater: ACL Live (2,750), Bass Concert Hall
- Large: Moody Center (15,000)

### Miami
- Club: Gramps, The Wharf (outdoor)
- Mid: Ball & Chain, Bardot, Revolution Live (1,700)
- Theater: Fillmore Miami Beach (2,700), James L. Knight Center
- Large: Kaseya Center, Hard Rock Stadium

*(Load market-localization refs for Mexico, Brazil, Spain, Italy, and other international markets.)*

---

## Booking Contact Research

Once venues are identified:

1. Find the booker:
   - Venue website → "Contact" or "Booking" page
   - Indie on the Move (US) — has booker contacts for hundreds of venues
   - Local music scene Facebook groups / industry forums
   - Call the venue directly and ask "Who's the talent buyer?"

2. Log each contact to Airtable Contacts table:
   - name, role ("Talent Buyer / Booker"), company (venue name), email, territory, category: "booking"

3. Check if artist's agent or manager already has a relationship — always lead with existing relationships.

---

## Output Format

```
Venue Research: [City] — [Artist]
Target capacity: [X-Y]
Date range: [when]

Recommended venues:

1. [Venue Name] ★★★★★
   Capacity: [X] | Genre fit: ✅ | Production: ✅
   Booker: [Name, email]
   Merch: [%]
   Notes: [why this is top pick]

2. [Venue Name] ★★★★
   Capacity: [X] | Genre fit: ✅ | Production: ⚠️
   Booker: [Name, email]
   Notes: [trade-offs]

3. [Venue Name] ★★★
   ...

Next steps:
• Create holds at venues 1 and 2
• Outreach to bookers via [email template / agent]
• [N] contacts added to Airtable
```

---

## Airtable Integration

**Reads:** Roster (artist live draw, genre), Shows (prior show history in this market)
**Writes:** Shows (create prospecting records), Contacts (log venue bookers)

---

## Related Skills

- **tour-routing**: uses venue research results to build a full tour routing
- **show-advancing**: once a show is booked, advances with the venue
- **market-localization**: loads territory venue circuit details — call this before researching international markets
- **tour-budgeting**: evaluates whether venue guarantee covers tour costs
