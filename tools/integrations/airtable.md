# Airtable Integration

Airtable is the operational database for musicbusinessskills. All skills read from and write to Airtable.

---

## Connection

**Type:** MCP (HTTP transport)
**Install:**
```bash
claude mcp add --transport http airtable https://mcp.airtable.com/mcp
```
**Authentication:** OAuth via claude.ai account (automatic on first use)

---

## Database Schema

See `setup/airtable-schema.json` for the complete schema.

**Tables:**
| Table | Purpose |
|-------|---------|
| Roster | Artist profiles and metadata |
| Releases | Release records and campaign status |
| Shows | Live shows, bookings, settlements |
| Tasks | Operational task list |
| Contacts | Industry contacts |
| Learnings | Operational learnings log |
| Catalog | Track-level catalog data |
| Campaigns | Marketing campaign records |

---

## Usage in Skills

**Reading data:**
- Use the Airtable MCP `list_records_for_table` with filters
- Always filter by relevant artist when artist-specific
- Load Roster record at start of any artist workflow

**Writing data:**
- Create records when new items are confirmed (show, release, contact)
- Update records as status changes (show: hold → confirmed → completed)
- Log learnings at the end of any workflow

**Finding table IDs:**
- Open your Airtable base in browser
- Go to Help → API documentation
- Table IDs appear in the URL and API docs

---

## Common Patterns

**Get all active artists:**
```
Filter: {status} = 'active'
Table: Roster
```

**Get upcoming shows for an artist:**
```
Filter: AND({artist} = '[name]', {date} >= TODAY(), {status} != 'cancelled')
Table: Shows
Sort: date ascending
```

**Get open tasks:**
```
Filter: OR({status} = 'pending', {status} = 'in_progress')
Table: Tasks
Sort: priority, due_date
```

**Log a learning:**
```
Create record in Learnings:
- date: today
- skill: [calling skill name]
- insight: [specific learning]
- territory: [if market-specific]
- artist: [if artist-specific]
```

---

## Setup

1. Create an Airtable account at airtable.com
2. Create a new base using `setup/airtable-schema.json` as reference
3. Note your base ID from the URL: `https://airtable.com/appXXXXXXXXXXXX/...`
4. Store base ID in `.agents/integrations-config.md`
5. Connect via MCP: `claude mcp add --transport http airtable https://mcp.airtable.com/mcp`
