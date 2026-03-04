#!/usr/bin/env node
/**
 * generate-assets.js
 *
 * Batch social asset generator using Figma MCP native workflow.
 * For each platform size: serves the template via local HTTP, generates a Figma
 * capture ID, opens the capture URL, polls until done, exports PNG.
 *
 * Usage:
 *   node scripts/generate-assets.js \
 *     --artist miranda-santizo \
 *     --release "Consuelo" \
 *     --release-date "2025-03-15" \
 *     --artwork "assets/artwork/consuelo-cover.jpg" \
 *     --template release-card \
 *     --sizes all
 *
 * Requires:
 *   - Figma MCP connected in Claude Code (mcp__figma__generate_figma_design)
 *   - Artist profile at .agents/artists/[artist-slug].md
 *   - figma_file_key set in artist profile (or pass --figma-file-key)
 *
 * NOTE: This script documents the workflow for the Claude Code agent to execute.
 * The actual Figma MCP tool calls (generate_figma_design, get_screenshot) must be
 * made by Claude Code — this script handles everything else and emits instructions
 * for the agent to complete the MCP steps.
 */

const fs   = require('fs');
const path = require('path');
const http = require('http');
const url  = require('url');
const { execSync, spawn } = require('child_process');

// ── CLI args ──────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const getArg = (flag, defaultVal) => {
  const i = args.indexOf(flag);
  return i !== -1 ? args[i + 1] : defaultVal;
};

const ARTIST_SLUG    = getArg('--artist', null);
const RELEASE_TITLE  = getArg('--release', null);
const RELEASE_DATE   = getArg('--release-date', new Date().toISOString().split('T')[0]);
const ARTWORK_PATH   = getArg('--artwork', null);
const TEMPLATE       = getArg('--template', 'release-card');
const SIZES          = getArg('--sizes', 'all');
const FIGMA_FILE_KEY = getArg('--figma-file-key', null);
const SERVER_PORT    = parseInt(getArg('--port', '8787'), 10);
const DRY_RUN        = args.includes('--dry-run');

if (!ARTIST_SLUG || !RELEASE_TITLE) {
  console.error('Usage: node generate-assets.js --artist <slug> --release "<title>" [options]');
  console.error('  --artist           Artist slug (e.g. miranda-santizo)');
  console.error('  --release          Release title');
  console.error('  --release-date     Release date (YYYY-MM-DD)');
  console.error('  --artwork          Path to artwork image');
  console.error('  --template         Template name (release-card|tour-card|playlist-card|promo-card)');
  console.error('  --sizes            Sizes: all | ig-feed,ig-story,youtube-thumb,og-press');
  console.error('  --figma-file-key   Figma file key (overrides artist profile)');
  console.error('  --port             HTTP server port (default: 8787)');
  console.error('  --dry-run          Print plan without executing');
  process.exit(1);
}

// ── Platform sizes ────────────────────────────────────────────────────────────

const ALL_SIZES = {
  'ig-feed':        { width: 1080, height: 1080,  label: 'Instagram Feed' },
  'ig-story':       { width: 1080, height: 1920,  label: 'Instagram Story / TikTok' },
  'youtube-thumb':  { width: 1280, height: 720,   label: 'YouTube Thumbnail / X Post' },
  'og-press':       { width: 1200, height: 630,   label: 'Facebook / OG / Press' },
  'spotify-canvas': { width: 720,  height: 1280,  label: 'Spotify Canvas' },
};

const sizesToGenerate = SIZES === 'all'
  ? Object.keys(ALL_SIZES)
  : SIZES.split(',').map(s => s.trim()).filter(s => ALL_SIZES[s]);

// ── Load artist profile ───────────────────────────────────────────────────────

const profilePath = path.resolve(`.agents/artists/${ARTIST_SLUG}.md`);
let artistProfile = {};

if (fs.existsSync(profilePath)) {
  const profileText = fs.readFileSync(profilePath, 'utf8');

  // Extract key fields from markdown frontmatter-style profile
  const extract = (key) => {
    const match = profileText.match(new RegExp(`${key}[:\\s]+([^\\n]+)`, 'i'));
    return match ? match[1].trim().replace(/^["']|["']$/g, '') : null;
  };

  artistProfile = {
    name:            extract('artist_name') || extract('name') || ARTIST_SLUG,
    primaryColor:    extract('primary_color') || '#1A1A2E',
    secondaryColor:  extract('secondary_color') || '#0D0D0D',
    accentColor:     extract('accent_color') || '#F4A01C',
    fontFamily:      extract('font_display') || extract('font_family') || 'Bebas Neue',
    figmaFileKey:    extract('figma_file_key') || FIGMA_FILE_KEY,
  };
} else {
  console.warn(`⚠  Artist profile not found at ${profilePath}`);
  console.warn('   Using defaults. Create the profile for accurate brand colors.');
  artistProfile = {
    name:           ARTIST_SLUG,
    primaryColor:   '#1A1A2E',
    secondaryColor: '#0D0D0D',
    accentColor:    '#F4A01C',
    fontFamily:     'Bebas Neue',
    figmaFileKey:   FIGMA_FILE_KEY,
  };
}

if (FIGMA_FILE_KEY) artistProfile.figmaFileKey = FIGMA_FILE_KEY; // CLI overrides profile

// ── Paths ─────────────────────────────────────────────────────────────────────

const TEMPLATE_DIR = path.resolve('skills/social-asset-gen/refs/templates');
const TEMPLATE_FILE = `${TEMPLATE}.html`;
const TEMPLATE_PATH = path.join(TEMPLATE_DIR, TEMPLATE_FILE);

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error(`Template not found: ${TEMPLATE_PATH}`);
  process.exit(1);
}

const releaseSlug = RELEASE_TITLE.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const dateStr     = RELEASE_DATE.replace(/-/g, '');
const OUTPUT_DIR  = path.resolve(`assets/generated/${ARTIST_SLUG}/${releaseSlug}-${dateStr}`);
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// ── Build query params for each size ─────────────────────────────────────────

const artworkUrl = ARTWORK_PATH
  ? `http://localhost:${SERVER_PORT}/${path.relative(TEMPLATE_DIR, path.resolve(ARTWORK_PATH))}`
  : '';

const buildUrl = (sizeKey) => {
  const { width, height } = ALL_SIZES[sizeKey];
  const params = new URLSearchParams({
    ARTIST_NAME:     artistProfile.name,
    RELEASE_TITLE:   RELEASE_TITLE,
    RELEASE_DATE:    RELEASE_DATE,
    ARTWORK_URL:     artworkUrl,
    PRIMARY_COLOR:   artistProfile.primaryColor,
    SECONDARY_COLOR: artistProfile.secondaryColor,
    ACCENT_COLOR:    artistProfile.accentColor,
    FONT_FAMILY:     artistProfile.fontFamily,
    WIDTH:           width,
    HEIGHT:          height,
  });
  return `http://localhost:${SERVER_PORT}/${TEMPLATE_FILE}?${params.toString()}`;
};

// ── Print plan ────────────────────────────────────────────────────────────────

console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`  Social Asset Generation — ${artistProfile.name}`);
console.log(`  Release: ${RELEASE_TITLE} (${RELEASE_DATE})`);
console.log(`  Template: ${TEMPLATE}`);
console.log(`  Sizes: ${sizesToGenerate.join(', ')}`);
console.log(`  Output: ${OUTPUT_DIR}`);
if (artistProfile.figmaFileKey) {
  console.log(`  Figma file: ${artistProfile.figmaFileKey}`);
} else {
  console.log('  Figma file: ⚠  not set — add figma_file_key to artist profile');
}
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

// ── Figma MCP instructions (for Claude Code agent) ────────────────────────────

console.log('FIGMA MCP STEPS (Claude Code executes these):');
console.log('─────────────────────────────────────────────');

for (const sizeKey of sizesToGenerate) {
  const { width, height, label } = ALL_SIZES[sizeKey];
  const pageUrl = buildUrl(sizeKey);
  const outputPath = path.join(OUTPUT_DIR, `${sizeKey}.png`);

  console.log(`\n[${sizeKey}] ${label} — ${width}×${height}`);
  console.log(`  1. Call mcp__figma__generate_figma_design:`);
  if (artistProfile.figmaFileKey) {
    console.log(`     { outputMode: "existingFile", fileKey: "${artistProfile.figmaFileKey}" }`);
  } else {
    console.log(`     { outputMode: "newFile" }  ← stores returned fileKey in artist profile`);
  }
  console.log(`  2. Open in browser (ONE AT A TIME — no parallel tabs):`);
  console.log(`     ${pageUrl}#figmacapture=<id>&figmadelay=3000`);
  console.log(`     → Set viewport: ${width}×${height}`);
  console.log(`  3. Poll until status: "completed"`);
  console.log(`  4. Call mcp__figma__get_screenshot with returned nodeId`);
  console.log(`  5. Save to: ${outputPath}`);
}

console.log('\n─────────────────────────────────────────────');
console.log(`\nHTTP server command (run before MCP steps):`);
console.log(`  python3 -m http.server ${SERVER_PORT} --directory ${TEMPLATE_DIR} &`);
console.log(`\nStop server after all captures:`);
console.log(`  kill $(lsof -i :${SERVER_PORT} | grep LISTEN | awk '{print $2}')`);

if (DRY_RUN) {
  console.log('\n[Dry run] — no files written. Remove --dry-run to generate.\n');
  process.exit(0);
}

// ── Start HTTP server ─────────────────────────────────────────────────────────

console.log(`\nStarting HTTP server on port ${SERVER_PORT}...`);

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let filePath = path.join(TEMPLATE_DIR, parsedUrl.pathname);

  // Allow serving artwork from repo root too
  if (!fs.existsSync(filePath)) {
    filePath = path.join(process.cwd(), parsedUrl.pathname);
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.css':  'text/css',
    '.js':   'application/javascript',
    '.png':  'image/png',
    '.jpg':  'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg':  'image/svg+xml',
  };

  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(SERVER_PORT, '127.0.0.1', () => {
  console.log(`Server running: http://localhost:${SERVER_PORT}`);
  console.log(`\nTemplate URL for Claude Code to use:`);
  console.log(`  ${buildUrl(sizesToGenerate[0])}`);
  console.log('\nPress Ctrl+C to stop the server after all captures are complete.\n');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${SERVER_PORT} already in use. Kill existing server first:`);
    console.error(`  kill $(lsof -i :${SERVER_PORT} | grep LISTEN | awk '{print $2}')`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nStopping server...');
  server.close();
  process.exit(0);
});
