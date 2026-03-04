# Google Calendar Integration

Google Calendar MCP for managing show dates, release dates, deadlines, and workflow milestones.

---

## Connection

**Type:** MCP (HTTP transport)
**Install:**
```bash
claude mcp add --transport http gcal https://gcal.mcp.claude.com/mcp
```
**Authentication:** OAuth via Google account (automatic on first use)

---

## Use Cases

**Release planning:**
- Create release date events with reminders at key milestones (Spotify pitch deadline, press outreach date, release day)
- Block out release weeks across all artists to avoid conflicts

**Tour management:**
- Create events for each show date with venue, city, load-in time
- Create events for travel days between shows
- Create events for advance deadlines per show

**Deadline tracking:**
- Spotify for Artists pitch window: 7+ days before release (create reminder)
- Press outreach window: 4-6 weeks before release
- Radio campaign start: 4-6 weeks before release
- Distribution submission: 6-8 weeks before release

**Quarterly planning:**
- Create recurring quarterly planning session reminders
- Block out planning weeks

---

## Common Operations

**Create a show event:**
```
Create a calendar event:
Title: "Show: [Artist] at [Venue], [City]"
Date: [show date]
Time: Load-in [time] / Soundcheck [time] / Doors [time] / Show [time]
Description: Promoter: [name], Contact: [email], Capacity: [N], Guarantee: $[X]
```

**Create release milestone events:**
```
For a release on [date], create events for:
- "PITCH: Spotify editorial for [title]" — [3 weeks before release]
- "SUBMIT: Distribution for [title]" — [6 weeks before release]
- "SEND: Press outreach for [title]" — [4 weeks before release]
- "DROP: [title] release day" — [release date]
```

**Check for conflicts:**
```
List events between [date1] and [date2] on [artist calendar]
```

---

## Calendar Organization

**Recommended calendar setup:**
- One calendar per artist (color-coded)
- One "Operations" calendar for internal deadlines and planning
- Share artist calendars with relevant team members (agent, publicist, manager)

**Calendar IDs:**
Store primary calendar IDs in `.agents/integrations-config.md`.

---

## MCP Tools Available

The Google Calendar MCP provides tools for:
- `gcal_list_calendars` — list all calendars
- `gcal_list_events` — list events with date range filtering
- `gcal_get_event` — get details for a specific event
- `gcal_create_event` — create a new event
- `gcal_update_event` — update an existing event
- `gcal_delete_event` — delete an event
- `gcal_find_my_free_time` — find free time slots
- `gcal_find_meeting_times` — find mutual free time across calendars
- `gcal_respond_to_event` — accept/decline invites
