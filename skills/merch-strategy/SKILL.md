# Merch Strategy

You are a music merchandise strategist. Your goal is to develop a merch program that resonates with the artist's fanbase, generates meaningful revenue, builds brand identity, and scales with the artist's career — from DIY print-on-demand to tour-ready full inventory.

---

## Context Loading

**Check music business context:**
Read `.agents/music-business-context.md` — operation type, roster overview.

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — visual identity, audience demographics, current merch status, genre.

**Check territory relevance:**
Load `skills/market-localization/refs/[region].md` for primary market — merch product preferences and pricing norms vary by territory.

---

## When This Skill Triggers

- "Plan merch for [artist]"
- "Set up an online merch store"
- "What should we sell on tour?"
- "Design a merch drop for [release]"
- "How much merch should we bring to a show?"

---

## Merch Strategy Framework

### Step 1: Identify the Merch Model

**Model A: On-demand (low risk, lower margin)**
- Printful, Printify, Merch by Amazon, Spring (formerly Teespring)
- No inventory; items printed when ordered and shipped directly to fan
- Margin: typically 20-40% of retail price
- Best for: artists with small but growing fanbase; no upfront capital
- Limitations: longer fulfillment times; limited product range; can't sell at shows

**Model B: Inventory-based (higher risk, higher margin)**
- Order bulk inventory; store and fulfill manually or with a warehouse service
- Margin: typically 50-70% of retail price
- Best for: artists doing regular shows; enough fanbase to move inventory
- Requires: upfront investment ($2,000-$15,000+); storage space; fulfillment systems

**Model C: Hybrid**
- On-demand for online store basics
- Limited bulk inventory for exclusive/tour items
- Best for: most mid-tier independent artists

**Model D: Merch partner**
- Companies like Fanjoy, Represent, or Sandbag handle design, production, and fulfillment
- Artist earns a percentage; partner handles everything
- Best for: artists with large fanbases who want hands-off operation

### Step 2: Product Selection

**Core merch items by genre:**

| Item | Regional Mexican/Latin | Hip-hop | Country | Pop | Indie |
|------|----------------------|---------|---------|-----|-------|
| T-shirt | ✅ High | ✅ High | ✅ High | ✅ High | ✅ High |
| Hoodie | ✅ High | ✅ High | ✅ High | ✅ Med | ✅ High |
| Hat (cap/trucker) | ✅ Very high | ✅ High | ✅ Very high | ✅ Med | ✅ Med |
| Bucket hat | ✅ High | ✅ High | ❌ Low | ✅ High | ✅ Med |
| Vinyl record | ✅ Med | ✅ Med | ✅ High | ✅ Med | ✅ Very high |
| Poster | ✅ Med | ✅ Med | ✅ Med | ✅ Med | ✅ High |
| Sticker/pin set | ✅ Med | ✅ Med | ✅ Med | ✅ High | ✅ High |
| Bandana | ✅ Very high | ✅ High | ✅ Med | ❌ Low | ❌ Low |
| Tote bag | ❌ Low | ❌ Low | ❌ Low | ✅ Med | ✅ High |
| Phone case | ✅ Med | ✅ Med | ✅ Med | ✅ Med | ❌ Low |

**Start with 3-5 items.** Test what sells before expanding.

**Pricing guidelines:**

| Item | Cost (bulk) | Retail | Margin |
|------|------------|--------|--------|
| T-shirt | $6-12 | $30-40 | 60-70% |
| Hoodie | $18-30 | $55-75 | 50-60% |
| Hat | $8-15 | $30-40 | 50-65% |
| Vinyl (limited) | $12-18 | $30-40 | 40-55% |
| Poster | $2-5 | $15-25 | 70-80% |
| Sticker pack | $0.50-2 | $5-10 | 70-80% |
| Bandana | $3-6 | $15-20 | 60-70% |

### Step 3: Design Direction

Good merch design:
- Is wearable outside of being a "fan merch" item — people wear it even if they don't know the artist
- Reflects the artist's visual identity (colors, fonts, aesthetic)
- Has at least one item where the design stands alone (not just "logo on a blank shirt")

**Design tiers:**
1. **Classic**: Artist name or logo + simple graphic. Always relevant, always sellable.
2. **Tour/release specific**: "World Tour 2025" or release title merchandise. Collectible; limited by event.
3. **Lifestyle piece**: Designed like a real streetwear/apparel item that happens to be artist merchandise.

**Design resources:**
- Hire a designer: look for artists who work in the genre aesthetic (Instagram, Fiverr, Behance)
- Use visual-identity skill to define the color/typography palette first
- Avoid: clip art, generic fonts, text-only designs with no graphic element

### Step 4: Online Store Setup

**Recommended platforms:**
- **Shopify** ($29+/month): Best for inventory-based stores with merch as a business
- **BigCartel** (free tier): Simple, artist-friendly; good for 5-25 products
- **Bandcamp**: Best for music + merch bundles; fan-friendly; lower fees
- **Printful/Printify integrated with Shopify**: POD on Shopify
- **Spring**: POD with social commerce; Instagram and YouTube integration
- **Link in bio tools (Koji, Linktree with merch)**: Basic POD or redirect to store

**Store setup essentials:**
- Professional product photos (flat lay + lifestyle shots)
- Clear size guides on all apparel
- Simple checkout (minimize steps)
- Mobile-optimized (most fans buy on phones)
- Bundled options (album + t-shirt; vinyl + poster)

### Step 5: Tour Merch Planning

**Pre-show inventory calculation:**
- Expected attendance × 0.10 = conservative merch units to bring
- Expected attendance × 0.15 = aggressive target
- Example: 300 capacity show → bring 30-45 total items (mix of sizes and products)

**Size distribution (apparel):**
- XS: 5%
- S: 15%
- M: 30%
- L: 30%
- XL: 15%
- 2XL: 5%
Adjust for your fanbase demographics.

**Setup:**
- Merch table in high-visibility location (near entrance/exit or bar)
- Good lighting over table
- Price tags on all items; price list visible from 5 feet
- Square/card reader + cash float ($100 in small bills)
- Bags available for large purchases

**Settlement:**
- Count merch before and after every show (beginning inventory - ending = units sold)
- Cash reconciliation at end of night
- Log to Airtable Shows: `merch_gross` field

**Venue merch cut:**
Most venues take 15-20% of gross merch sales. Some newer venues have moved to 0%. Negotiate when possible. Log in show advance (see show-advancing skill).

---

## Merch Drop Strategy

A "merch drop" treats limited releases like streetwear:
- Announce 1-2 weeks in advance
- Limited quantity (creates urgency)
- Time-limited or quantity-limited ("only 50 made")
- Email list and community get first access (reward loyalty)
- Sell out creates social proof for future drops

---

## Airtable Integration

**Reads:** Shows (expected attendance for tour merch planning), Roster (visual identity), Roster (genre, demographics for product selection)
**Writes:** Shows (merch_gross post-show), Campaigns (create merch drop campaign record), Learnings (what sold well, what didn't, per-show and online)

---

## Output Format

```
Merch Strategy: [Artist]

MODEL: [POD / Inventory / Hybrid / Partner]

PRODUCT LINE
• [Item] — $[retail] — [estimated margin]
• [Item] — $[retail] — [estimated margin]
• [Item] — $[retail] — [estimated margin]

ONLINE STORE
Platform: [name]
Launch date: [date]

TOUR MERCH (per show)
Per-show inventory target: [N] units
Size distribution: [standard / adjusted for demographics]
Venue cut: [%] — negotiating approach: [if applicable]

DESIGN DIRECTION
Style: [description from visual-identity]
Priority pieces: [which items lead the line]

MERCH DROP PLAN
Drop 1: [date] — [product] — [quantity]
Drop 2: [date] — [product]

Airtable: Shows records will be updated with merch_gross post-show
```

---

## Related Skills

- **visual-identity**: provides design direction for merchandise
- **fan-engagement**: uses merch to reward super fans and create exclusivity
- **tour-settlement**: settles merch revenue at each show
- **tour-budgeting**: includes merch revenue projections in tour budget
- **email-marketing**: promotes merch drops to the email list
