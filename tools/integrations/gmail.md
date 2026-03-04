# Gmail Integration

Gmail MCP for communications, outreach, and email tracking.

---

## Connection

**Type:** MCP (HTTP transport)
**Install:**
```bash
claude mcp add --transport http gmail https://gmail.mcp.claude.com/mcp
```
**Authentication:** OAuth via Google account (automatic on first use)

---

## Use Cases

**Show advancing:**
- Draft advance emails to promoters and venues
- Send stage plots, input lists, and hospitality riders
- Track advance confirmation replies

**Press outreach:**
- Draft press release emails for new releases
- Send EPK links to media contacts
- Track outreach status (pair with Airtable Contacts follow-up dates)

**Industry outreach:**
- Draft cold outreach to booking agents, music supervisors, promoters
- Follow-up email sequences

**Team communication:**
- Send settlement docs post-show
- Coordinate with collaborators around releases

**Email marketing (basic):**
- For larger list campaigns: use dedicated email marketing tools (Mailchimp, Klaviyo)
- For individual or small-batch outreach: Gmail MCP is appropriate

---

## Common Operations

**Search for emails from a promoter:**
```
Search Gmail for: from:[promoter-email] subject:advance
```

**Draft a press release email:**
```
Draft an email to [contact name] at [publication]:
Subject: "Premiere Opportunity: [Artist] — '[Track Title]' — [Release Date]"
[Press release content from press-kit skill]
```

**Draft advance email:**
```
Draft a show advance email to [venue contact]:
- Load-in time request
- Stage plot attached (reference local file)
- Input list
- Hospitality needs
- Hotel details needed
```

**Track follow-up status:**
After sending outreach, log the date to Airtable Contacts follow_up_date field.

---

## MCP Tools Available

The Gmail MCP provides:
- `gmail_get_profile` — get account info
- `gmail_search_messages` — search emails with query
- `gmail_read_message` — read a specific email
- `gmail_read_thread` — read full email thread
- `gmail_list_drafts` — list email drafts
- `gmail_create_draft` — create a new draft email

**Note:** This MCP creates drafts for review — it does not send emails automatically. Review all drafts before sending.

---

## Email Etiquette for Music Industry

**Press outreach:**
- Subject line: specific, not clickbait — include artist name, release title, date
- Body: keep it to 3-4 sentences + link; editors are busy
- Attach: EPK as PDF or link to online EPK
- Follow up: once after 5-7 days; don't spam

**Booking outreach:**
- Lead with: who the artist is, streaming data, comparable draws
- Be direct about the ask: "interested in connecting about [city] dates in [timeframe]"
- Attach or link: one-sheet with streaming stats and live history

**Advancing:**
- Use a template for efficiency; personalize the venue/promoter name
- Include all requested documents in first email to minimize back-and-forth
- Deadline: advance 2-4 weeks before show for club shows; 4-6 weeks for larger

**Sync pitching:**
- Keep it brief: artist name, track title, genre/mood, streaming stats, licensing terms
- Include a download link for the track (private SoundCloud or WeTransfer)
- Don't pitch more than 3-4 tracks per email
