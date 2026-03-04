# mcp-image / Nano Banana Integration

AI image generation via Google Gemini. Used by `social-asset-gen` and `ad-creative-music` for generating promotional visuals, artwork, and ad creative.

---

## Connection

**Type:** MCP (stdio)
**Package:** `mcp-image` (npm)
**Install:**
```bash
# Get Gemini API key: https://aistudio.google.com/apikey
claude mcp add mcp-image \
  --scope user \
  --env GEMINI_API_KEY=YOUR_GEMINI_API_KEY \
  --env IMAGE_OUTPUT_DIR=/absolute/path/to/assets/generated \
  --env IMAGE_QUALITY=balanced \
  -- npx -y mcp-image
```

**Config:** Set `IMAGE_OUTPUT_DIR` to the absolute path of your `assets/generated/` folder.

---

## Environment Variables

| Variable | Required | Description |
|----------|---------|-------------|
| `GEMINI_API_KEY` | Yes | From https://aistudio.google.com/apikey (free) |
| `IMAGE_OUTPUT_DIR` | Yes | Absolute path where images are saved |
| `IMAGE_QUALITY` | No | `fast`, `balanced`, `quality` (default: balanced) |

---

## Use Cases

**Social asset generation:**
- Background images for HTML templates
- Promotional artwork when no photo is available
- Texture and color field backgrounds
- Abstract/atmospheric visuals matching artist aesthetic

**Ad creative:**
- Visual concepts for ad campaigns
- Test creative variations
- Thumbnail concepts for YouTube

**Press kit:**
- Conceptual promotional images for press use

---

## Prompting Guide

**Structure effective prompts:**
```
[Subject/scene], [style descriptors], [lighting], [color palette], [mood]
```

**Good prompt examples:**

For Regional Mexican artist:
```
A cinematic desert landscape at golden hour, dusty mountains in the distance,
warm amber and ochre tones, cinematic film photography style, wide shot,
no people, suitable as a music promo background
```

For urban/hip-hop artist:
```
Neon-lit city street at night, rain-slicked pavement reflecting purple and blue
lights, moody urban atmosphere, high contrast, cinematic photography style,
no text, no people
```

For indie/alternative:
```
Minimalist abstract color field, soft gradient from deep teal to warm gold,
subtle grain texture, fine art photography aesthetic, square format
```

**Avoid in prompts:**
- Specific real people (use generic "silhouette of a person" if human elements needed)
- Text in the image (add text via HTML template instead)
- Copyrighted characters or logos

**Style keywords that work well:**
- `cinematic photography`, `film grain`, `golden hour lighting`
- `minimalist`, `flat design`, `geometric`
- `neon`, `cyberpunk`, `moody`
- `desert`, `urban`, `forest`, `ocean`
- `warm tones`, `cool tones`, `monochromatic`

---

## Output

Images are saved to `IMAGE_OUTPUT_DIR` with auto-generated filenames.

**Recommended naming before using in templates:**
```
assets/generated/[artist-slug]-[release-slug]-[type]-[size].png
e.g.: artist-name-single-title-bg-1080x1920.png
```

---

## Workflow with social-asset-gen

1. `social-asset-gen` skill identifies the need for background image
2. Calls mcp-image with a prompt tuned to artist's visual identity
3. Image saved to `assets/generated/`
4. Puppeteer injects the image URL into the HTML template
5. Puppeteer screenshots the template at exact platform dimensions
6. Final PNG saved to `assets/generated/`

---

## Alternative: Replicate MCP

If mcp-image is not set up, the `social-asset-gen` skill can fall back to Replicate MCP for image generation using FLUX or Stable Diffusion models.

See `tools/integrations/replicate.md` for setup.

---

## Gemini API Key

- Free tier available at https://aistudio.google.com/apikey
- Free tier includes sufficient quota for music business use cases
- No credit card required for free tier
- Image generation uses Gemini's Imagen model
