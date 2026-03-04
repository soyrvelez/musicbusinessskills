# Puppeteer Integration

Headless browser automation for converting HTML/CSS templates to pixel-perfect PNG social media assets at exact dimensions.

---

## Connection

**Type:** npm library (local, no MCP)
**Install:**
```bash
npm install -g puppeteer
# Or locally in repo root:
npm install puppeteer
```

**Verify:**
```bash
node -e "const p = require('puppeteer'); p.launch().then(b => { console.log('Puppeteer OK'); b.close(); })"
```

---

## Purpose

Puppeteer renders HTML templates in a real browser (headless Chromium) and takes screenshots at exact pixel dimensions. This is the most reliable way to generate precise social media assets with correct fonts, layouts, and proportions.

**Why not just export from design software?**
- Puppeteer enables dynamic content injection (artist name, artwork URL, colors, dates)
- Batch generation across all platform sizes from a single template
- No manual design work for each asset — write the template once, generate infinite variations

---

## Usage Pattern

The `social-asset-gen` skill uses Puppeteer via a Node.js script pattern:

```javascript
const puppeteer = require('puppeteer');
const fs = require('fs');

async function generateAsset(templatePath, data, outputPath, width, height) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Set exact viewport
  await page.setViewport({ width, height, deviceScaleFactor: 2 }); // 2x for retina

  // Load template
  let html = fs.readFileSync(templatePath, 'utf8');

  // Inject data
  html = html
    .replace('{{ARTIST_NAME}}', data.artistName)
    .replace('{{RELEASE_TITLE}}', data.releaseTitle)
    .replace('{{RELEASE_DATE}}', data.releaseDate)
    .replace('{{ARTWORK_URL}}', data.artworkUrl)
    .replace('{{PRIMARY_COLOR}}', data.primaryColor)
    .replace('{{SECONDARY_COLOR}}', data.secondaryColor)
    .replace('{{WIDTH}}', width)
    .replace('{{HEIGHT}}', height);

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Screenshot to PNG
  await page.screenshot({
    path: outputPath,
    clip: { x: 0, y: 0, width, height }
  });

  await browser.close();
  console.log(`Generated: ${outputPath}`);
}
```

---

## Platform Size Reference

| Platform | Format | Width | Height |
|---------|--------|-------|--------|
| Instagram Feed | Square | 1080 | 1080 |
| Instagram Story / TikTok | Vertical | 1080 | 1920 |
| Instagram Carousel | Square | 1080 | 1080 |
| X (Twitter) Post | Landscape | 1600 | 900 |
| X Header | Wide | 1500 | 500 |
| Facebook Post | Landscape | 1200 | 630 |
| Facebook Cover | Wide | 1640 | 924 |
| YouTube Thumbnail | Landscape | 1280 | 720 |
| Spotify Canvas | Vertical | 720 | 1280 |
| Press / OG Image | Landscape | 1200 | 630 |

Full reference: `skills/social-asset-gen/refs/platform-sizes.md`

---

## Batch Generation

Generate all sizes in a loop:

```javascript
const sizes = [
  { name: 'ig-feed', width: 1080, height: 1080 },
  { name: 'ig-story', width: 1080, height: 1920 },
  { name: 'twitter-post', width: 1600, height: 900 },
  { name: 'youtube-thumb', width: 1280, height: 720 }
];

for (const size of sizes) {
  await generateAsset(
    templatePath,
    data,
    `assets/generated/${artistSlug}-${releaseSlug}-${size.name}.png`,
    size.width,
    size.height
  );
}
```

---

## Troubleshooting

**Puppeteer not found:**
- Check global install: `npm list -g puppeteer`
- If global doesn't work, use local: `npm install puppeteer` in project root
- Then require with local path: `require('./node_modules/puppeteer')`

**Fonts not rendering correctly:**
- Use system fonts (Arial, Helvetica, Georgia) for reliability
- For custom fonts: use Google Fonts via CSS `@import` in template
- Ensure `waitUntil: 'networkidle0'` when loading external fonts

**Images not loading in template:**
- Use absolute file paths for local images: `file:///absolute/path/to/image.jpg`
- Or embed images as base64 in the HTML

**Linux (no GUI environment):**
```bash
# Install Chromium dependencies on Linux:
apt-get install -y chromium-browser
# Then launch with:
puppeteer.launch({ executablePath: '/usr/bin/chromium-browser', args: ['--no-sandbox'] })
```

**macOS:** Works out of the box — Chromium bundled with Puppeteer.
