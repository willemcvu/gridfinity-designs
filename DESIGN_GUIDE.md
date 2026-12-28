# Design guide

How to make another holder that matches the ones in this repo. The [breaker bar holder](breaker-bar-holder/) is the reference design.

## The look

- **Plain solid blocks.** Flat sides, rounded vertical corners, no stacking lip.
- **Pockets follow the tool.** Match its real steps and tapers instead of cutting one big rectangle.
- **The tool lies flat and drops in from above.** The walls rise just past its centre, so most of its shape stays visible.
- **Labels only where sizes need them.** Raised 0.6 mm, bold, and separate bodies so they can print in a second color.
- **Nothing sticks out.** The holder's end walls enclose both ends of the tool.
- **Long tools get two holders,** one at each end, with open space between them to grab the tool.

## Standard dimensions

All in mm.

| Feature | Value |
|---|---|
| Grid unit | 42 × 42, height unit 7 |
| Block size | units × 42 − 0.5 (1 → 41.5, 3 → 125.5) |
| Block corner radius | 3.75 |
| Height | whole height units, feet included (4u = 28) |
| Side clearance, smooth parts | 0.5 per side |
| Side clearance, knurled parts | 0.8 per side |
| Lengthwise clearance | 2 at each end |
| Wall height past the tool's centre | 3.5 |
| Side walls | at least 3 |
| End walls | at least 4.5 |
| Floor above the feet | at least 1.75 |
| Lead-in chamfer on pocket openings | 0.8 |
| Inside corner radius | 1 to 2; use the smaller end where a square tool edge sits close to the corner |
| Magnets and screws | none |

**Foot profile,** one per grid unit, as centred rounded squares joined by straight lofts:

| Height | Size | Corner radius |
|---|---|---|
| 0 | 35.6 | 0.8 |
| 0.8 | 37.2 | 1.6 |
| 2.6 | 37.2 | 1.6 |
| 4.75 | 41.5 | 3.75 |

Don't round or change the feet. They have to fit standard baseplates.

## Steps

1. **Measure the tool** with calipers: overall length, every diameter, and where each step or taper starts and ends, all from the same end. A photo next to a ruler helps catch missed details.
2. **Choose the footprint.** Take the tool length plus 4 mm of clearance and two end walls, then round up to whole units.
3. **Model the tool** as simple bodies named `REF ...`, so you can check the fit.
4. **Build the holder.** [`templates/starter-holder.ts`](templates/starter-holder.ts) makes the feet, the block and a basic round groove. Add pockets for the tool's other features.
5. **Use named parameters** for tool sizes and clearances, such as `clr`, so the fit is easy to adjust.
6. **Add finishing last:** inside radii first, then lead-in chamfers.
7. **Check it:**
   - no overlap between the holder and the `REF` bodies
   - the tool can move slightly lengthwise, but a wall or step stops it
   - it prints feet down without supports
   - exported STLs are watertight and the right size
8. **Export, make the previews and add a README** as described below.

The starter template runs through SolidCraft's MCP `run_script` tool. In any other CAD program, use the dimensions above.

> **Units:** write `mm` on every size in a script. SolidCraft reads bare sizes in the document's units, so a design set to inches turns `0.8` into 0.8 inches.

## Preview images

Every design gets the same style of picture, with a faint 42 mm grid behind it to show its size.

1. Centre the design on the origin, with its feet on Z = 0.
2. Hide sketches, the ground grid and the axes.
3. Render a **transparent, orthographic** PNG at 1400 × 700, from camera position `[150, -260, 210]` looking at `[0, 0, 5]`. With SolidCraft's MCP `screenshot` tool, that is `transparent: true` and `fov: 0`.
4. Add the grid with [`templates/preview_grid.py`](templates/preview_grid.py), giving the footprint in grid units. It needs only Python 3:

   ```
   python3 templates/preview_grid.py render.png preview.png 10 1
   ```

5. Check that the holders line up with the grid squares.
6. Make one image with the tool and one without.

For a design that doesn't suit this view, move the camera nearer or farther in the same direction and change `EYE` in the script to match.

| Item | Colour |
|---|---|
| Holder, metric | `#2f6fb4` (blue) |
| Holder, SAE | `#b43a3a` (red) |
| Holder, neither metric nor SAE | `#5a5d62` (dark grey) |
| Labels | `#f2f2f2` |
| Tool | `#858b94` |
| Background | `#2e3440` |
| Grid lines | white, 20% opacity |

## Folder layout

```
tool-name-holder/
├── README.md
├── tool-name-holder.sc      parametric source
├── tool-name-holder.step    all parts, in position
├── part-name.stl            one per printed part
└── images/
    ├── with-tool.png
    └── holders.png
```

Keep the design's README short: a link or model number for the tool, images, size, placement, fit parameters, and whether it has been test-printed. Then add it to the table in the [main README](README.md).

## Before publishing

This repo is public. Check files for names, email addresses and local file paths, including inside `.sc` files (they are zip archives) and photo metadata.
