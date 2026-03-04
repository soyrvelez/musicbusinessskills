# Platform Size Specifications

All dimensions are in pixels. All files should be exported as PNG or JPEG at 72 DPI (web) unless noted.

Puppeteer `deviceScaleFactor: 2` doubles the physical pixel count for retina displays — set viewport to the listed dimensions; the exported file will be 2x.

---

## Instagram

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Feed — Square | 1080 | 1080 | 1:1 | Most versatile feed format |
| Feed — Portrait | 1080 | 1350 | 4:5 | Fills more screen real estate |
| Feed — Landscape | 1080 | 566 | ~1.91:1 | Least common for music |
| Story | 1080 | 1920 | 9:16 | Safe zone: keep content between y=250 and y=1620 |
| Reel cover | 1080 | 1920 | 9:16 | Same as Story |
| Carousel slide | 1080 | 1080 | 1:1 | Each slide same size |
| Profile photo | 320 | 320 | 1:1 | Displays as circle; center subject |
| Highlight cover | 1080 | 1920 | 9:16 | Displayed as circle in center crop |

**Safe zones (Story/Reel):**
- Top: 250px — Instagram UI (profile name, close button)
- Bottom: 300px — CTA buttons, links, Instagram controls
- Keep all critical content between y=250 and y=1620

---

## TikTok

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Video / Cover | 1080 | 1920 | 9:16 | Primary format |
| Profile photo | 200 | 200 | 1:1 | Displays as circle |

**Safe zones (TikTok video):**
- Top: 150px — back button, search
- Bottom: 400px — like/comment/share buttons, caption, music info
- Left: 80px at bottom — partially obscured by UI
- Keep key content in center: y=150 to y=1520, x=80 to x=1000

---

## YouTube

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Thumbnail | 1280 | 720 | 16:9 | Most important; must read at tiny size |
| Channel art / banner | 2560 | 1440 | ~1.78:1 | Safe zone: center 1546×423 |
| Profile photo | 800 | 800 | 1:1 | Displays as circle |
| Shorts cover | 1080 | 1920 | 9:16 | Same as TikTok/Story |
| Community post image | 1080 | 1080 | 1:1 | Square, like Instagram |

**Thumbnail best practices:**
- Faces with expressive emotion perform well
- Large, high-contrast text (readable at 120×68px — the smallest display size)
- Consistent brand framing across all thumbnails
- Maximum 3 visual elements (don't overcrowd)

---

## X (Twitter)

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| In-stream image (single) | 1600 | 900 | 16:9 | Displayed in timeline |
| In-stream image (2-image grid) | 1200 | 900 | 4:3 | Each image |
| In-stream image (3-4 grid) | 1200 | 900 | 4:3 | Each image |
| Profile photo | 400 | 400 | 1:1 | Displays as circle |
| Header / banner | 1500 | 500 | 3:1 | Desktop-visible banner |
| Card image (link preview) | 1200 | 628 | ~1.91:1 | Auto-generated from OG tags |

---

## Facebook

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Post image | 1200 | 630 | ~1.91:1 | Landscape standard |
| Post image (square) | 1200 | 1200 | 1:1 | Fills more mobile screen |
| Story | 1080 | 1920 | 9:16 | Same as Instagram Story |
| Cover photo | 1640 | 924 | ~16:9 | Cropped to 1640×664 on desktop |
| Profile photo | 170 | 170 | 1:1 | Displays as circle |
| Event cover | 1920 | 1080 | 16:9 | Show events, album release events |
| Ad (feed) | 1080 | 1080 | 1:1 | Square performs best in feed |
| Ad (stories) | 1080 | 1920 | 9:16 | Full-screen vertical |

---

## Spotify

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Track / Album artwork | 3000 | 3000 | 1:1 | Minimum 3000×3000 for delivery |
| Spotify Canvas (static) | 720 | 1280 | 9:16 | Short vertical loop (3-8 seconds for video) |
| Artist profile header | 2660 | 1140 | ~2.33:1 | Set in Spotify for Artists |
| Playlist cover | 3000 | 3000 | 1:1 | Square, same as artwork |

**Artwork requirements:**
- JPEG or PNG; under 10MB
- RGB color mode (not CMYK)
- No explicit text in clean-version artwork
- No website URLs in artwork (Apple Music rejects)

---

## Apple Music / iTunes

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Album artwork | 3000 | 3000 | 1:1 | Same as Spotify |
| Artist image | 4320 | 1080 | 4:1 | Wide banner on artist page |

---

## SoundCloud

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Track artwork | 800 | 800 | 1:1 | Square; minimum 800×800 |
| Profile photo | 800 | 800 | 1:1 | |
| Header | 2480 | 520 | ~4.77:1 | Wide banner |

---

## Bandcamp

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| Album artwork | 3000 | 3000 | 1:1 | Same as Spotify |
| Banner | 900 | 350 | ~2.57:1 | Custom header |

---

## Press / Open Graph (Website, Blog, Press)

| Format | Width | Height | Aspect Ratio | Notes |
|--------|-------|--------|-------------|-------|
| OG image / press image | 1200 | 630 | ~1.91:1 | Standard web share image |
| Hero / feature image (wide) | 1920 | 1080 | 16:9 | Blog headers, editorial features |
| Billboard / banner | 970 | 250 | ~3.88:1 | Rarely used for music |

---

## Email

| Format | Width | Notes |
|--------|-------|-------|
| Email header image | 600 | Max width for most email clients |
| Email banner | 600 | 200:600 height:width is common |

---

## Print (if applicable)

| Format | Width | Height | DPI | Notes |
|--------|-------|--------|-----|-------|
| Poster (A3) | 3508 | 4961 | 300 | Standard show poster |
| Poster (US Letter) | 2550 | 3300 | 300 | |
| Handbill (half-letter) | 2550 | 1650 | 300 | |
| Business card | 1050 | 600 | 300 | |
| CD/vinyl insert (square) | 4724 | 4724 | 300 | 15.75" × 15.75" at 300 DPI |

---

## Quick Reference — Most-Used Sizes

| Asset | Width | Height |
|-------|-------|--------|
| Instagram Feed (square) | 1080 | 1080 |
| Instagram / TikTok Story | 1080 | 1920 |
| YouTube Thumbnail | 1280 | 720 |
| X Post | 1600 | 900 |
| Facebook Post | 1200 | 630 |
| Spotify Canvas | 720 | 1280 |
| Release Artwork (delivery) | 3000 | 3000 |
| OG / Press Image | 1200 | 630 |
