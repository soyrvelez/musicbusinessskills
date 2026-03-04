# Figma MCP Integration

Read-only access to Figma design files for extracting design tokens, brand specs, and template context. Used by `social-asset-gen` and `visual-identity` skills.

---

## Connection

**Type:** MCP (HTTP transport)
**Install:**
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```
**Authentication:** OAuth via Figma account (in-browser on first use)
**Access:** Read-only — cannot modify Figma files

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
