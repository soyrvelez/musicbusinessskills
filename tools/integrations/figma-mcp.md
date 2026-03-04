# Figma MCP Integration

Two distinct capabilities:
1. **Read** — extract design tokens and specs from existing Figma files (`get_design_context`, `get_screenshot`, `get_metadata`)
2. **Write** — capture local HTML pages into Figma as design frames (`generate_figma_design`)

Used by `social-asset-gen` and `visual-identity` skills.

**social-asset-gen now uses Figma MCP as the primary generation path** — HTML templates are served locally, captured into Figma as named frames, and exported as PNG. This replaces the Puppeteer screenshot approach.

---

## Connection

**Type:** MCP (HTTP transport)
**Install:**
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```
**Authentication:** OAuth via Figma account (in-browser on first use)

---

## HTML → Figma Capture (`generate_figma_design`)

Renders a local HTML page and pushes it into a Figma file as a frame. Used to build the social asset library showcase pages.

### Prerequisites

1. HTML file must have this script in `<head>`:
   ```html
   <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>
   ```
2. A local HTTP server must be serving the file (Figma requires `http://`, not `file://`)

### Quick-start server

```bash
# From the assets/figma-showcase/ directory (or repo root):
python3 -m http.server 8787 &

# Verify:
lsof -i :8787

# Kill when done:
kill $(lsof -i :8787 | grep LISTEN | awk '{print $2}')
```

### Capture workflow

**Step 1 — Generate a capture ID**

Call `generate_figma_design` with `outputMode`:
- `"newFile"` → creates a new Figma file, returns a `fileKey`
- `"existingFile"` + `fileKey` → adds a new page to an existing file
- `"clipboard"` → copies frame to clipboard for manual paste

```
tool: mcp__figma__generate_figma_design
params: { outputMode: "existingFile", fileKey: "<fileKey>" }
```

**Step 2 — Open the capture URL**

Use the URL returned by the tool (includes `#figmacapture=<id>&...`). Open in the default browser:

```bash
open "http://localhost:8787/<page>.html#figmacapture=<id>&figmaendpoint=https%3A%2F%2Fmcp.figma.com%2Fmcp%2Fcapture%2F<id>%2Fsubmit&figmadelay=3000"
```

`figmadelay=3000` gives the page 3 seconds to render before capture — use this to avoid race conditions.

**Step 3 — Poll until complete**

Wait ~8 seconds, then poll:
```
tool: mcp__figma__generate_figma_design
params: { captureId: "<id>" }
```

Repeat every 5 seconds until `status: "completed"`. The response includes the node URL when done.

### Capture multiple pages

Each capture ID is **single-use** (one page only). For multiple pages:
- If adding to an existing file: generate all IDs upfront, but **open tabs one at a time** (not in parallel) — background tab JS throttling causes captures to hang
- Wait for each to reach `completed` before opening the next

### Known pitfalls

| Problem | Cause | Fix |
|---------|-------|-----|
| Capture stays `pending` indefinitely | Tab was opened in background while other tabs had focus | Generate a fresh capture ID and open it as the only active tab |
| `get_metadata` fails with "Required nodeId" | Tool requires both fileKey and nodeId | Use `get_screenshot` with `nodeId: "0:1"` to inspect file structure instead |
| Page renders blank in Figma | Capture script missing from HTML, or `file://` URL used | Verify script tag in `<head>`, use `http://localhost:...` |

### Asset generation workflow (social-asset-gen)

The full batch workflow for generating artist social assets:

**Step 1 — Run the batch script**
```bash
node scripts/generate-assets.js \
  --artist miranda-santizo \
  --release "Consuelo" \
  --release-date "2025-03-15" \
  --artwork "assets/artwork/consuelo-cover.jpg" \
  --template release-card \
  --sizes all
```

The script starts the HTTP server and prints the exact MCP calls and URLs needed.

**Step 2 — Execute MCP calls (Claude Code)**
For each size (in order — NOT parallel):
1. `mcp__figma__generate_figma_design` → get capture ID
2. Open the printed URL in browser → wait for Figma to capture the frame
3. Poll `mcp__figma__generate_figma_design` with `captureId` until `status: "completed"`
4. `mcp__figma__get_screenshot` with the returned `nodeId` → save PNG

**Step 3 — Stop server**
Ctrl+C the script, or:
```bash
kill $(lsof -i :8787 | grep LISTEN | awk '{print $2}')
```

**Templates available (in `skills/social-asset-gen/refs/templates/`):**
- `release-card.html` — new single, EP, album (universal)
- `tour-card.html` — show announcement
- `playlist-card.html` — playlist placement
- `promo-card.html` — flexible (milestones, press, collabs)

All templates support URL query param injection (e.g. `?ARTIST_NAME=...&PRIMARY_COLOR=%23C4402F`) AND `{{PLACEHOLDER}}` replacement for pre-processing.

**Figma file key storage:**
Store the artist's Figma file key in their profile at `.agents/artists/[slug].md`:
```
figma_file_key: KdS0EOL1VsAhbfTpNXCeRJ
```

### Existing showcase files

Location: `assets/figma-showcase/`
Figma file key: `KdS0EOL1VsAhbfTpNXCeRJ`

| File | Figma page | Contents |
|------|-----------|---------|
| `01-system.html` | System | Color tokens, type scale, template legend |
| `02-square-1-1.html` | Square 1:1 | New Single, Tour Date, Playlist Add @ 1080×1080 |
| `03-vertical-9-16.html` | Vertical 9:16 | Same 3 templates @ 1080×1920 + IG safe zones |
| `04-landscape-16-9.html` | Landscape 16:9 | New Single, Tour Date @ 1600×900 |
| `05-og-press.html` | OG/Press | Release Announcement, Generic Promo @ 1200×630 |
| `06-meta-ads.html` | Meta Ads | 1:1 / 9:16 / 1.91:1 with text-safe zones |
| `07-tiktok-ads.html` | TikTok Ads | 1080×1920 with TikTok UI safe zones |
| `08-youtube-ads.html` | YouTube Ads | 1280×720 with 5-sec skip zone |
| `00-asset-swap.html` | Asset Swap | Interactive multi-format preview; drop artwork/photo to update all sizes |

To re-capture any page after edits:
```bash
python3 -m http.server 8787 &
# then run the capture workflow above with outputMode: "existingFile", fileKey: "KdS0EOL1VsAhbfTpNXCeRJ"
```

---

---

## Use Cases

**social-asset-gen:**
- Extract color palettes from brand Figma files
- Read typography specs (font family, weights, sizes)
- Get layout dimensions and spacing from existing templates

**visual-identity:**
- Pull brand guidelines from Figma
- Extract color codes, gradient definitions
- Read font specifications

**ad-creative-music:**
- Get creative brief specs from Figma frames
- Extract artwork references

---

## What You Can Extract

From a Figma file with artist brand assets:
- **Colors:** hex codes, opacity, gradients
- **Typography:** font family names, sizes, weights, letter-spacing
- **Spacing:** padding, margins from components
- **Image references:** artwork URLs or frame contents
- **Layer names:** to understand design structure

---

## Setup

1. Create (or get access to) a Figma file with your artist's brand assets
2. Store the Figma file URL in `.agents/integrations-config.md`
3. Connect the Figma MCP via the install command above
4. Authenticate with your Figma account in the browser prompt

---

## Usage Pattern

```
Read the Figma file at [Figma URL] and extract:
- Primary brand color
- Secondary color
- Font family used for headlines
- Font family used for body text
```

Use the extracted values to populate CSS variables in HTML templates:
```css
:root {
  --primary: #[extracted-color];
  --font-heading: '[extracted-font]';
}
```

---

## Optional

Figma MCP is optional — `social-asset-gen` works without it by reading visual identity from the artist profile in `.agents/artists/[name].md` (which stores colors and fonts directly).

Use Figma MCP when:
- You have a Figma file with established brand assets
- You want to pull exact brand specs programmatically
- A designer has set up Figma templates for the artist

Skip Figma MCP when:
- Visual identity is defined in the artist profile template
- No Figma files exist for the artist
