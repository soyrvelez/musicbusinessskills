# Social Asset Generation (Figma MCP Native)

You are a social media asset generator. Your goal is to produce pixel-perfect images for every platform using the Figma MCP — pushing HTML layouts into Figma as named frames, then exporting as PNG — so the artist has professional assets in a live Figma file and local PNG exports ready for every post.

---

## Context Loading

**Check music business context:**
Read `.agents/music-business-context.md` — operation type, roster overview.

**Check for artist profile:**
Read `.agents/artists/[artist-name].md` — visual identity (hex colors, fonts, photo URL, artwork links).

**Check visual identity:**
If visual identity has not been defined, run visual-identity skill first.

**Check platform size specs:**
Load `skills/social-asset-gen/refs/platform-sizes.md` for exact dimensions.

---

## When This Skill Triggers

- "Generate social assets for [release]"
- "Create Instagram post for [artist]"
- "Make a TikTok cover for [title]"
- "Generate all platform sizes for [artwork]"
- "Create tour date announcement graphic"
- "I need a Spotify Canvas for [title]"
- "Push assets to Figma for [artist]"

---

## Generation System — Figma MCP Native

### Why Figma MCP (not Puppeteer)

| | Puppeteer | Figma MCP |
|---|---|---|
| Rendering | Headless Chrome screenshot | Figma vector rendering |
| Output | Local PNG only | Live Figma file + PNG export |
| Sharing | Files on disk | Shareable Figma link for client review |
| Typography | Google Fonts via CDN | Figma native font rendering |
| Iteration | Edit code, re-run script | Edit in Figma, re-export |
| Multi-size | N script runs | All frames in one Figma page |

### Core Workflow

```
1. Load artist profile → extract visual identity (colors, fonts, artwork URL)
2. Select template type based on announcement
3. For each platform size:
   a. Inject artist data into template HTML ({{VARIABLE}} replacement)
   b. Start local HTTP server (required — Figma cannot capture file:// URLs)
   c. Call generate_figma_design → returns capture ID
   d. Open capture URL in browser → wait for completion
   e. Call get_screenshot → save PNG to assets/generated/[artist]/[release]/
4. All frames land in the artist's Figma page
5. Log to Airtable Campaigns
```

---

## Template Selection

| Template | When to Use | Key Variables |
|---------|------------|---------------|
| `refs/templates/release-card.html` | New single or EP/album release | ARTIST_NAME, RELEASE_TITLE, RELEASE_DATE, ARTWORK_URL, CTA_TEXT |
| `refs/templates/tour-card.html` | Show announcement | ARTIST_NAME, VENUE, CITY, SHOW_DATE, TICKET_LINK, ARTIST_PHOTO_URL |
| `refs/templates/playlist-card.html` | Playlist placement announcement | ARTIST_NAME, TRACK_TITLE, PLAYLIST_NAME, PLAYLIST_FOLLOWERS, ARTWORK_URL |
| `refs/templates/promo-card.html` | Flexible — milestones, press hits, collabs | All standard variables; flexible layout |

Each template is ratio-neutral — it uses CSS `aspect-ratio` rather than fixed pixel sizes, so the same HTML renders correctly at 1:1, 9:16, 16:9, and 1.91:1. Figma captures at whichever viewport you set.

### Platform Size Presets

| Platform | Ratio | Width | Height | Frame name |
|----------|-------|-------|--------|-----------|
| Instagram Feed | 1:1 | 1080 | 1080 | `ig-feed` |
| Instagram Story / TikTok | 9:16 | 1080 | 1920 | `ig-story` |
| YouTube Thumbnail / X Post | 16:9 | 1280 | 720 | `youtube-thumb` |
| Facebook / OG / Press | 1.91:1 | 1200 | 630 | `og-press` |
| Spotify Canvas | 9:16 | 720 | 1280 | `spotify-canvas` |

---

## Step-by-Step Execution

### Step 1 — Load artist identity

From `.agents/artists/[name].md`, extract:
```
PRIMARY_COLOR    = visual_identity.primary_color
SECONDARY_COLOR  = visual_identity.secondary_color
ACCENT_COLOR     = visual_identity.accent_color
FONT_FAMILY      = visual_identity.font_display
ARTWORK_URL      = [release artwork path or URL]
ARTIST_NAME      = artist_name
RELEASE_TITLE    = [from user input]
RELEASE_DATE     = [from user input, formatted: "15 de marzo 2025"]
CTA_TEXT         = [from user input or default "Disponible ahora"]
```

### Step 2 — Start local HTTP server

```bash
# From the skills/social-asset-gen/refs/templates/ directory:
python3 -m http.server 8787 &
SERVER_PID=$!

# Verify it's running:
lsof -i :8787
```

### Step 3 — For each platform size, generate one Figma frame

For each size (ig-feed, ig-story, youtube-thumb, og-press):

**3a. Generate capture ID and open capture URL**
```
tool: mcp__figma__generate_figma_design
params: {
  outputMode: "existingFile",
  fileKey: "[artist-figma-file-key from .agents/integrations-config.md]"
}
```

This returns a capture URL. Open it with the correct viewport:
```bash
# Example for 1080×1080 ig-feed:
open "http://localhost:8787/release-card.html?WIDTH=1080&HEIGHT=1080&ARTIST_NAME=...#figmacapture=<id>&figmadelay=3000"
```

**CRITICAL:** Open tabs ONE AT A TIME. Background tab JS throttling causes captures to hang indefinitely.

**3b. Poll until completed**
```
tool: mcp__figma__generate_figma_design
params: { captureId: "<id>" }
```
Poll every 5 seconds. When `status: "completed"`, the frame is in Figma.

**3c. Export as PNG**
```
tool: mcp__figma__get_screenshot
params: {
  fileKey: "[artist-figma-file-key]",
  nodeId: "[returned node ID from capture]"
}
```
Save the returned image to:
`assets/generated/[artist-slug]/[release-slug]/[frame-name].png`

### Step 4 — Stop server

```bash
kill $SERVER_PID
# Or: kill $(lsof -i :8787 | grep LISTEN | awk '{print $2}')
```

### Step 5 — Verify and report

List all generated files with dimensions. Log to Airtable Campaigns.

---

## Figma File Organization

**Recommended structure:**
- One Figma file per artist: `[Artist] — Social Assets`
- One page per release: `[YYYY-MM-DD] — [Release Title]`
- Frames named: `ig-feed`, `ig-story`, `youtube-thumb`, `og-press`, `spotify-canvas`

Store the artist's Figma file key in `.agents/artists/[name].md` under `figma_file_key`.

If no Figma file exists yet, use `outputMode: "newFile"` on the first capture — this creates a fresh file and returns a `fileKey` to store.

---

## Template Variable Injection

All templates use `{{VARIABLE}}` placeholders. The batch script or manual process replaces these before serving:

```javascript
// In the HTTP server response or as URL query params:
const data = {
  ARTIST_NAME:    "Miranda Santizo",
  RELEASE_TITLE:  "Consuelo",
  RELEASE_DATE:   "15 de marzo 2025",
  ARTWORK_URL:    "http://localhost:8787/artwork.jpg",
  PRIMARY_COLOR:  "#C4402F",
  SECONDARY_COLOR:"#1A1A2E",
  ACCENT_COLOR:   "#F4A01C",
  FONT_FAMILY:    "Bebas Neue",
  CTA_TEXT:       "Disponible ahora"
};

let html = fs.readFileSync(templatePath, 'utf8');
Object.entries(data).forEach(([k, v]) => {
  html = html.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), v);
});
```

For the Figma capture workflow, inject via URL query params (template reads them via `URLSearchParams`) or via a pre-processing step that writes a temp HTML file.

---

## Batch Generation (scripts/generate-assets.js)

For generating all sizes at once, use the batch script:

```bash
node scripts/generate-assets.js \
  --artist miranda-santizo \
  --release "Consuelo" \
  --release-date "2025-03-15" \
  --artwork "assets/artwork/consuelo-cover.jpg" \
  --template release-card \
  --sizes all
```

The script handles:
1. Loading the artist profile
2. Starting the HTTP server
3. Looping through all platform sizes sequentially (NOT parallel — Figma tab throttling)
4. Capturing each size into Figma
5. Exporting PNGs
6. Stopping the server

See `scripts/generate-assets.js` for full implementation.

---

## Fallback: mcp-image + AI Background

If the artist has no artwork yet, generate a background with mcp-image first:

**mcp-image prompt structure:**
```
[Subject/scene description] — [Style: cinematic / minimal / bold] — [Color palette: {PRIMARY_COLOR} and {SECONDARY_COLOR}] — [Mood] — no text, no people, no logos, high resolution
```

**Example:**
```
Abstract geometric shapes dissolving into light, minimal design, warm amber (#F4A01C) and deep navy (#1A1A2E), ethereal mood — no text, no people, photorealistic
```

Save the generated image to `assets/generated/[artist]/[release]/bg.png`, then use it as `ARTWORK_URL` in the template.

---

## Output Directory Structure

```
assets/generated/
└── [artist-slug]/
    └── [release-slug]-YYYY-MM-DD/
        ├── ig-feed.png           (1080×1080)
        ├── ig-story.png          (1080×1920)
        ├── youtube-thumb.png     (1280×720)
        ├── og-press.png          (1200×630)
        └── spotify-canvas.png    (720×1280)
```

---

## Airtable Integration

**Reads:** Artistas (visual identity — colors, fonts), Releases (release title, date, artwork), Shows (for tour card details)
**Writes:** Proyectos (log asset generation batch: which sizes, template used, Figma file key, date generated)

---

## Output Format

```
Social Assets Generated: [Release Title] — [Artist]
Date: [date]
Figma file: [figma.com/file/KEY/Artist-Social-Assets?node-id=...]

FILES
✅ ig-feed.png — 1080×1080
✅ ig-story.png — 1080×1920
✅ youtube-thumb.png — 1280×720
✅ og-press.png — 1200×630
⏳ spotify-canvas.png — generate separately if needed

Location: assets/generated/[artist]/[release]/
Template: [template name]
AI background: [generated / not used]
```

---

## Known Gotchas

| Problem | Cause | Fix |
|---------|-------|-----|
| Capture stays `pending` | Tab opened in background while others had focus | Generate fresh capture ID; open as the only active tab |
| Blank frame in Figma | `file://` URL or missing capture script in HTML | Use `http://localhost:8787/...` only |
| Wrong dimensions | Viewport not set correctly | Verify `?WIDTH=X&HEIGHT=Y` params or script viewport setting |
| Font not rendering | Google Font CDN request timing | Add `figmadelay=5000` instead of 3000; or embed font as base64 |

---

## Related Skills

- **visual-identity**: defines the colors, fonts, and visual direction used in templates
- **social-content**: writes the copy/captions that pair with these assets
- **content-calendar**: schedules when assets will be posted
- **release-marketing**: coordinates the asset package with the release campaign
- **ad-creative-music**: uses generated assets as starting points for paid ad visuals
