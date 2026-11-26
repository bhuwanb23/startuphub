# Buildation visuals

Slide-ready visuals for the StartupHub buildation (pitch deck / funding) narrative.
Each visual is authored once as SVG and exported to PNG at 2x (2400 x 1200 px).

## Layout

| File | Panel | Canvas (SVG) | PNG (2x) |
|---|---|---|---|
| `svg/novelty.svg` | 01 Novelty — what makes us different | 1200 x 600 | 2400 x 1200 |
| `svg/value-proposition.svg` | 02 Value Proposition — why it matters | 1200 x 600 | 2400 x 1200 |

Both panels are 2:1 and stack vertically to fill one 1:1 square (6" x 6" ->
two 6" x 3" blocks).

## Files

```
svg/                          editable sources (do not hand-edit the PNGs)
png/                          PNG with the #F7FAFF background (drop straight into a deck)
png/transparent/              PNG with the background removed (alpha, for coloured slides)
scripts/svg-to-png.mjs        regenerates every PNG from svg/
```

## Regenerating the PNGs

```bash
node docs/buildation/scripts/svg-to-png.mjs
```

The script reads `svg/*.svg`, never writes to them, and renders through
`sharp` (librsvg). Transparent variants are produced from an in-memory copy
with the background `<rect>` stripped, so the SVG sources stay untouched.

`sharp` is borrowed from the app workspace
(`startuphub-visual-design-direction/node_modules/sharp`); if it is not found,
install it locally with `npm i -D sharp`.

## Slide placement

1. Place `png/novelty.png` at the top of the square, 6" wide x 3" tall.
2. Place `png/value-proposition.png` directly below it at the same size.
3. Align left, and lock the aspect ratio so the images do not stretch.
