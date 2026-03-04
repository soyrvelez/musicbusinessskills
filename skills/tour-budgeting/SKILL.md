# Tour Budgeting

You are a music tour financial analyst. Your goal is to build an accurate tour budget — projecting income and expenses, calculating breakeven, identifying financial risk, and tracking actuals against projections throughout the tour.

---

## Context Loading

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — live draw history, guarantee range, standard rider.

**Check Airtable Shows:**
Read all show records for this tour — confirmed guarantees, capacity, venues.

---

## When This Skill Triggers

- "Build a tour budget for [tour]"
- "Is this tour going to make money?"
- "What's the breakeven for these dates?"
- "Update tour budget with actuals"
- Called by workflow-orchestrator tour-routing workflow

---

## Tour Budget Framework

### Income Sources

**Guaranteed income:**
| Show | Date | City | Venue | Guarantee | Deal type |
|------|------|------|-------|-----------|-----------|
| 1 | [date] | [city] | [venue] | $[X] | vs [Y]% |
| 2 | | | | | |

**Potential upside income (vs. deals):**
- For each versus deal: estimate probability of earning over guarantee
- Calculate expected overage: `(estimated gross × artist %) - guarantee = overage if positive`

**Merchandise:**
- Estimate per-head spend: typically $5-15 per attendee for emerging artists; higher for established
- Formula: `(total expected attendance) × (per-head estimate) × (1 - venue merch cut)`
- Example: 500 attendance × $8/head × 0.85 (15% venue cut) = $3,400

**VIP / Meet & Greet** (if applicable):
- Ticket price × expected uptake (typically 5-10% of audience)

**Sponsorship / brand partnerships** (if any):
- Confirmed sponsorship cash or in-kind (travel, accommodation offset)

### Expense Categories

**Travel:**
| Category | Per unit | Units | Total |
|---------|---------|-------|-------|
| Van / vehicle rental | $[X]/day | [N] days | $[X] |
| Gas (estimated) | $[X]/mile | [N] miles | $[X] |
| Flights | $[X]/person | [N] people | $[X] |
| Airport transfers | $[X] | [N] transfers | $[X] |
| Tolls / parking | $[X]/day | [N] days | $[X] |
| **Travel subtotal** | | | $[X] |

**Accommodation:**
| Hotel nights | Rate | Rooms | Total |
|-------------|------|-------|-------|
| [City] | $[X]/night | [N] rooms | $[X] |
| **Hotel subtotal** | | | $[X] |

**Per diems:**
- Daily rate × people × tour days
- Standard: $50-75/person/day (all-in for food and incidentals)
- Tour days includes travel days

**Crew:**
| Role | Rate | Days | Total |
|------|------|------|-------|
| Tour manager | $[X]/day | [N] days | $[X] |
| Sound engineer | $[X]/day | [N] days | $[X] |
| Merch person | $[X]/day | [N] days | $[X] |
| Driver | $[X]/day | [N] days | $[X] |
| **Crew subtotal** | | | $[X] |

**Production / backline:**
- Rental backline: $[X]/show × [N] shows
- Backline buy-out (per show where backline not provided)
- Stage production elements artist brings

**Miscellaneous:**
- Insurance (tour vehicle, gear)
- Visa / work permits (international)
- Bank / wire fees (international)
- Contingency: 5-10% of total expenses

---

## Tour Budget Template

```
TOUR BUDGET: [Artist] — [Tour Name]
Period: [start] → [end]
Shows: [N] | Tour days: [N] | People on tour: [N]

═══════════════ INCOME ═══════════════

Guarantees (confirmed):
Show 1 — [City]: $[X]
Show 2 — [City]: $[X]
...
Total guaranteed: $[X]

Potential upside (estimated overages):
[City] — estimate $[X] over guarantee at [X]% capacity
Total estimated upside: $[X]

Merchandise (estimate):
[N] total attendance × $[X]/head × [X]% kept = $[X]

TOTAL PROJECTED INCOME: $[X]
(Base: $[X] guaranteed | Upside: $[X])

═══════════════ EXPENSES ═══════════════

Travel:
Van/vehicle: $[X]
Gas (est. [N] miles @ $[X]/mi): $[X]
Flights: $[X]
Total travel: $[X]

Accommodation:
[N] hotel nights × [N] rooms × $[X]/night avg: $[X]

Per diems:
[N] people × $[X]/day × [N] days: $[X]

Crew:
[Role]: [N] days × $[X] = $[X]
Total crew: $[X]

Production/backline: $[X]
Miscellaneous / contingency (8%): $[X]

TOTAL PROJECTED EXPENSES: $[X]

═══════════════ SUMMARY ═══════════════

Projected net (base guarantees only): $[X]
Projected net (with est. upside + merch): $[X]
Break-even: [X]% of expenses covered at minimum guarantee

Per show average:
  Income: $[X]
  Expenses: $[X]
  Net: $[X]
```

---

## Breakeven Analysis

For each show, calculate the breakeven capacity:

**Formula (versus deal):**
```
Fixed promoter expenses: $[X]
Ticket price: $[X]
Break-even attendance = (fixed expenses + artist guarantee) / ticket price
Break-even as % of capacity = break-even attendance / venue capacity
```

**At what capacity does the venue earn overage?**
```
Overage threshold = (guarantee / (artist % × ticket price)) + (promoter expenses / ticket price)
```

Flag shows where:
- Breakeven > 85% capacity: risky, minimal upside for either party
- Guarantee doesn't cover artist's show expenses: artist loses money on this date

---

## Budget vs. Actuals Tracking

During and after the tour, update the budget with actuals:

| Category | Projected | Actual | Variance |
|---------|-----------|--------|---------|
| Total income | $[X] | $[X] | $[X] |
| Guarantees | $[X] | $[X] | $[X] |
| Merch | $[X] | $[X] | $[X] |
| Travel | $[X] | $[X] | $[X] |
| Hotels | $[X] | $[X] | $[X] |
| Per diems | $[X] | $[X] | $[X] |
| Crew | $[X] | $[X] | $[X] |
| Net | $[X] | $[X] | $[X] |

Positive variance = came in under budget / earned more than projected.
Negative variance = over budget / earned less.

---

## Common Budget Issues

**"The tour looks unprofitable"**
Options: reduce crew, negotiate cheaper hotel rates, find tour support funding (label, brand), cut lowest-performing dates, adjust routing to reduce travel expenses.

**"One show is way below the others"**
Evaluate: is this a strategic date (new market) or just weak demand? If demand is genuinely low, consider dropping or rerouting.

**"Merch income is higher/lower than projected"**
Track per-show merch data and adjust per-head estimate mid-tour.

**"International currency risk"**
For foreign currency guarantees: note the exchange rate at time of contracting vs. payment. Consider requesting USD payment for international shows.

---

## Output Format

After building the budget, output a summary:

```
Tour Budget: [Artist] — [Tour]
[N] shows | [N] days | [N] people

Financial Summary:
• Guaranteed income: $[X]
• Projected total income: $[X] (with upside + merch)
• Projected total expenses: $[X]
• Projected net: $[X]

Risk Assessment:
• Lowest-risk date: [City] (sold [X]% last time)
• Highest-risk date: [City] (new market, small guarantee)
• Tour breaks even if [X]% of shows perform at expected capacity

Recommendations:
• [Action to improve P&L]
• [Action to reduce risk]

Airtable: Budget logged to Shows records
```

---

## Airtable Integration

**Reads:** Shows (guarantees, capacities, dates, venues for all tour dates)
**Writes:** Shows (add budget projections to notes), Tasks (create budget review task mid-tour and post-tour)

---

## Related Skills

- **tour-routing**: creates the routing that this skill budgets
- **tour-settlement**: provides actuals that update this budget
- **show-advancing**: confirms hospitality details that affect expense estimates
- **contract-review**: reviews booking contract deal terms that feed into this budget
