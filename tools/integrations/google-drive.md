# Google Drive Integration

Google Drive for storing documents, contracts, press kits, assets, and one-sheets. Accessed via the Gmail MCP (shared Google auth).

---

## Connection

**Type:** Via Gmail MCP (shared OAuth) — Drive access available when Gmail MCP is connected
**No separate install required** — authenticates through the same Google OAuth as Gmail

---

## Use Cases

**Press kits (EPKs):**
- Store PDF press kits in Drive
- Share via public link with media contacts
- Update EPK folder with new artist bios and photos

**Contracts:**
- Store executed contracts in a secure Drive folder
- Share with attorney for review
- Organize by artist and by type (booking, publishing, distribution)

**Show advances:**
- Store advance sheets, stage plots, input lists
- Share with venues via Drive link

**Assets:**
- Store high-resolution press photos
- Brand assets (logos, color files)
- Master audio files (for sync pitching)

**One-sheets / artist decks:**
- Artist one-sheet PDFs for promoter pitching
- Booking decks for agency relationships

---

## Folder Structure

Recommended Drive folder organization:

```
Music Business Ops/
├── [Artist Name 1]/
│   ├── Press Kit/
│   │   ├── Bio/
│   │   ├── Photos/ (hi-res, web-res)
│   │   └── EPK-[YYYY].pdf
│   ├── Contracts/
│   │   ├── Booking/
│   │   ├── Distribution/
│   │   └── Other/
│   ├── Releases/
│   │   └── [Release Title]/
│   │       ├── Artwork/
│   │       └── Audio/
│   └── Live/
│       └── Advances/
├── [Artist Name 2]/
│   └── ...
└── Operations/
    ├── Templates/
    └── Airtable exports/
```

---

## Common Operations

**Share press kit with media contact:**
```
Get the Google Drive link for [artist]'s press kit and share it with [contact name].
Make the link: view-only, anyone with the link.
```

**Store a contract:**
```
Save this contract to Google Drive under [artist]/Contracts/[type]/.
Name it: [Artist]-[ContractType]-[Year]-[Counterparty].pdf
```

**Create a one-sheet:**
```
Create an artist one-sheet for [artist] with streaming data, bio, and key stats.
Save it to [artist]/Press Kit/ in Google Drive.
```

---

## File Naming Conventions

Use consistent naming for easy retrieval:
- Press photos: `ArtistName-Photo-[YYYY]-[01/02/03].jpg`
- Contracts: `ArtistName-ContractType-YYYY-Counterparty.pdf`
- One-sheets: `ArtistName-OneSheet-YYYY-Q[X].pdf`
- EPKs: `ArtistName-EPK-YYYY.pdf`

---

## Notes

- Set sharing permissions carefully: contracts should be restricted; press kits can be public link
- Use Google Drive's "Shared drives" for team collaboration (vs. individual Drive for solo operation)
- Google Drive is not a substitute for proper contract management (use an attorney for contract review)
