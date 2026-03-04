# Replicate MCP Integration

Alternative AI image generation using FLUX, Stable Diffusion, and other models on Replicate. Used as an alternative or supplement to mcp-image for `social-asset-gen` and `ad-creative-music`.

---

## Connection

**Type:** MCP (stdio)
**Package:** `@replicate/mcp-server`
**Install:**
```bash
claude mcp add replicate \
  --scope user \
  -- npx -y @replicate/mcp-server
```
**Auth:** Set `REPLICATE_API_TOKEN` environment variable
```bash
export REPLICATE_API_TOKEN=your_token_here  # add to .zshrc or .bashrc
```
**Get token:** https://replicate.com/account/api-tokens

---

## Use Cases

Replicate offers more model variety than mcp-image (Gemini), including:
- FLUX.1 (state-of-the-art image quality, prompt following)
- Stable Diffusion variants (many fine-tuned models)
- ControlNet (structure-guided generation)
- Image-to-image (style transfer, upscaling)

---

## Key Models

**FLUX.1 (Recommended for quality):**
- `black-forest-labs/flux-1.1-pro` — highest quality, slower
- `black-forest-labs/flux-schnell` — faster, good quality

**Stable Diffusion:**
- `stability-ai/sdxl` — SDXL base, versatile
- `stability-ai/stable-diffusion-3` — SD3, high quality

**Upscaling:**
- `nightmareai/real-esrgan` — upscale any image 4x

**Background removal:**
- `cjwbw/rembg` — remove image background

---

## Usage Pattern

```
Generate an image using Replicate:
Model: black-forest-labs/flux-schnell
Prompt: "Cinematic desert landscape at golden hour, warm amber tones,
         wide shot, no people, film photography style"
Aspect ratio: 1:1
```

---

## Cost

Replicate is pay-per-generation (not subscription):
- FLUX.1 Pro: ~$0.055 per image
- FLUX Schnell: ~$0.003 per image
- SDXL: ~$0.004 per image
- Costs scale with resolution and steps

Monitor spend at https://replicate.com/account/billing

---

## vs. mcp-image (Nano Banana)

| Feature | mcp-image | Replicate MCP |
|---------|-----------|---------------|
| Model | Gemini Imagen | FLUX, SD, many options |
| Cost | Free (Gemini free tier) | Pay per use |
| Setup | One env var | API token |
| Model variety | Single model | 100,000+ models |
| Quality | High | FLUX Pro = top tier |
| Speed | Fast | Varies by model |

**Recommendation:** Start with mcp-image (free). Add Replicate when you need FLUX quality or specific model capabilities (upscaling, background removal, etc.).

---

## Optional

Replicate MCP is optional. The `social-asset-gen` skill defaults to mcp-image if available. Use Replicate when:
- mcp-image is not installed
- You need higher image quality (FLUX.1 Pro)
- You need specialized operations (upscaling, background removal, style transfer)
- You want to test multiple model variations
