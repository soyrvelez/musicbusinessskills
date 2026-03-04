# Social Asset Generation

You are a social media asset generator. Your goal is to produce pixel-perfect static images for every platform and format — using AI image generation (mcp-image / Nano Banana) for creative visuals and Puppeteer HTML-to-PNG rendering for exactly-sized layout exports — so the artist always has professional-quality assets ready for every post.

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

---

## Two-Layer Generation System

### Layer 1: AI Image Generation (mcp-image / Nano Banana)

Use mcp-image for generating creative visuals:
- Release announcement backgrounds
- Promo visuals and textures
- Artwork extensions / variations
- Portrait-style artist visuals (when reference images provided)

**mcp-image prompt structure:**
```
[Subject description] — [Style descriptor] — [Color palette from artist profile] — [Mood/atmosphere] — [Technical: high quality, 4k, no text]
```

**Example:**
```
Desert landscape at golden hour with dramatic storm clouds, dust and haze, warm amber and deep rust tones, cinematic wide shot, no text, no people, photorealistic — for a Regional Mexican artist promo background
```

**Important:** Generate backgrounds and textures without text — all text is added in Layer 2.

### Layer 2: HTML Template → Puppeteer Screenshot

HTML/CSS templates define the exact layout for each asset type. Puppeteer renders them at exact pixel dimensions.

**Template selection:**
- New single announcement → `refs/templates/new-single.html`
- Tour date announcement → `refs/templates/tour-date.html`
- Playlist add announcement → `refs/templates/playlist-add.html`
- Release announcement (album/EP) → `refs/templates/release-announcement.html`
- Generic promotional → `refs/templates/generic-promo.html`

**How to generate an asset using Puppeteer:**

```javascript
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generateAsset(templatePath, outputPath, width, height, data) {
  let html = fs.readFileSync(templatePath, 'utf8');

  // Inject artist data
  Object.entries(data).forEach(([key, value]) => {
    html = html.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
  });

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 2 }); // 2x for retina
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: outputPath, type: 'png', fullPage: false });
  await browser.close();

  console.log(`Generated: ${outputPath}`);
}
```

**Template variables injected:**
```javascript
const data = {
  ARTIST_NAME: "Artist Name",
  RELEASE_TITLE: "Track Title",
  RELEASE_DATE: "March 15, 2025",
  ARTWORK_URL: "/path/to/artwork.jpg",
  PRIMARY_COLOR: "#C4402F",
  SECONDARY_COLOR: "#1A1A2E",
  ACCENT_COLOR: "#F4A01C",
  FONT_FAMILY: "Bebas Neue",
  CTA_TEXT: "Out Now — Listen Everywhere"
};
```

---

## Platform Size Specs

Load `refs/platform-sizes.md` for full specifications. Quick reference:

| Platform | Format | Width | Height |
|---------|--------|-------|--------|
| Instagram Feed | Square | 1080 | 1080 |
| Instagram Story | Vertical | 1080 | 1920 |
| TikTok | Vertical | 1080 | 1920 |
| YouTube Thumbnail | Landscape | 1280 | 720 |
| X Post | Landscape | 1600 | 900 |
| Spotify Canvas | Vertical | 720 | 1280 |
| Facebook Post | Landscape | 1200 | 630 |
| Press / OG Image | Landscape | 1200 | 630 |

---

## Asset Generation Workflows

### Workflow 1: New Single Release Package

**Outputs:** Instagram Feed, Instagram Story, TikTok, X Post, YouTube Thumbnail

**Steps:**
1. Load artist profile → extract colors, fonts, artwork URL
2. Generate AI background (if no existing artwork): mcp-image call
3. Select template: `new-single.html`
4. For each platform size:
   - Set viewport dimensions
   - Inject artist data + artwork
   - Screenshot to `assets/generated/[artist]-[title]-[platform].png`
5. Return file list

**Output folder:** `assets/generated/[artist]-[release-title]/`

### Workflow 2: Tour Date Announcement

**Outputs:** Instagram Feed, Instagram Story, TikTok, Facebook

**Steps:**
1. Load artist profile + show data from Airtable Shows
2. Select template: `tour-date.html`
3. Inject: artist name, venue, city, date, ticket link, artist photo
4. Generate per platform size

### Workflow 3: Playlist Add Announcement

**Outputs:** Instagram Story, Instagram Feed, X Post

**Template:** `playlist-add.html`
**Variables:** PLAYLIST_NAME, PLAYLIST_FOLLOWERS, TRACK_TITLE, ARTIST_NAME, ARTWORK_URL

### Workflow 4: Spotify Canvas

**Output:** 720×1280 MP4 (video) or PNG

For static Canvas: use `refs/platform-sizes.md` spec; generate at 720×1280.
For animated Canvas: requires video editing tool (outside this skill's scope — flag to team).

---

## Template Guide

Each template in `refs/templates/` is designed for a specific use case. Choose based on the announcement type:

| Template | When to Use | Key Variables |
|---------|------------|---------------|
| `new-single.html` | Single track release — debut or new release | ARTIST_NAME, RELEASE_TITLE, RELEASE_DATE, ARTWORK_URL, CTA_TEXT |
| `release-announcement.html` | EP or album release — multi-track project | ARTIST_NAME, RELEASE_TITLE, RELEASE_DATE, ARTWORK_URL, TRACK_COUNT, CTA_TEXT |
| `tour-date.html` | Show announcement — single or multi-date | ARTIST_NAME, VENUE, CITY, SHOW_DATE, TICKET_LINK, ARTIST_PHOTO_URL |
| `playlist-add.html` | Playlist placement announcement | ARTIST_NAME, TRACK_TITLE, PLAYLIST_NAME, PLAYLIST_FOLLOWERS, ARTWORK_URL |
| `generic-promo.html` | Flexible — milestones, press hits, collabs, any promo moment | All standard variables; flexible layout |

**Visual identity → template variable mapping:**
From the artist profile `.agents/artists/[name].md`, map fields to template variables:

```
visual_identity.primary_color    → {{PRIMARY_COLOR}}
visual_identity.secondary_color  → {{SECONDARY_COLOR}}
visual_identity.accent_color     → {{ACCENT_COLOR}}
visual_identity.font_display     → {{FONT_FAMILY}}
artwork_url                      → {{ARTWORK_URL}}
artist_name                      → {{ARTIST_NAME}}
```

If font is a Google Font, the template's `<head>` loads it via Google Fonts CDN — confirm internet connection is available when Puppeteer renders, or pre-embed the font as base64.

---

## Puppeteer Troubleshooting

Common issues and fixes:

**"Chrome not found" or "Failed to launch browser":**
```bash
# Reinstall Puppeteer with bundled Chromium
npm install puppeteer
# Or specify Chrome path explicitly:
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
```

**"Screenshot is blank or white":**
- Increase wait time: change `waitUntil: 'networkidle0'` to `waitUntil: 'networkidle2'` or add a manual delay:
  ```javascript
  await new Promise(resolve => setTimeout(resolve, 2000));
  ```
- Check if external images (artwork URLs) are loading — use local file paths instead:
  ```javascript
  html = html.replace('{{ARTWORK_URL}}', `file://${path.resolve('./assets/artwork.jpg')}`);
  ```

**"Font not rendering correctly":**
- If using Google Fonts: ensure Puppeteer has network access, or embed font as local file
- Add `await page.waitForNetworkIdle()` before taking screenshot

**"Output is blurry":**
- `deviceScaleFactor: 2` is set for retina — if output looks too large, set to `1`
- Check that viewport matches the target dimensions exactly

**"Script runs but no file appears":**
- Check that `assets/generated/` directory exists: `mkdir -p assets/generated/[artist]/[release]/`
- Check file path in `outputPath` — must be absolute or relative to script directory

**Node.js version issues:**
- Requires Node.js 18+ for current Puppeteer versions
- Check: `node --version`

---

## Output Directory Structure

```
assets/generated/
└── [artist-name]/
    └── [release-title]-[YYYY-MM-DD]/
        ├── ig-feed.png           (1080×1080)
        ├── ig-story.png          (1080×1920)
        ├── tiktok.png            (1080×1920)
        ├── youtube-thumb.png     (1280×720)
        ├── x-post.png            (1600×900)
        ├── facebook.png          (1200×630)
        └── spotify-canvas.png    (720×1280)
```

---

## Airtable Integration

**Reads:** Roster (visual identity — colors, fonts), Releases (release title, date, artwork), Shows (tour date details for tour announcement assets)
**Writes:** Campaigns (log asset generation: which sizes, which template, date generated)

---

## Output Format

```
Social Assets Generated: [Release Title] — [Artist]
Date: [date]

FILES
✅ ig-feed.png — 1080×1080
✅ ig-story.png — 1080×1920
✅ tiktok.png — 1080×1920
✅ youtube-thumb.png — 1280×720
✅ x-post.png — 1600×900
✅ facebook.png — 1200×630
⏳ spotify-canvas.png — manual step needed (animated)

Location: assets/generated/[artist]/[release]/

Template used: [template name]
AI background: [generated / not used]
```

---

## Related Skills

- **visual-identity**: defines the colors, fonts, and visual direction used in templates
- **social-content**: writes the copy/captions that pair with these assets
- **content-calendar**: schedules when these assets will be posted
- **release-marketing**: coordinates the asset package with the release campaign
