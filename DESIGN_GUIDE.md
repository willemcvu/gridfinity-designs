# Design guide

How to make another holder that matches the ones in this repo. The [breaker bar holder](breaker-bar-holder/) is the reference design.

## The look

- **Plain solid blocks.** Flat sides, rounded vertical corners, no text or stacking lip.
- **Pockets follow the tool.** Match its real steps and tapers instead of cutting one big rectangle.
- **The tool lies flat and drops in from above.** The walls rise just past its centre, so most of its shape stays visible.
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
| Lengthwise clearance | 1 at each end |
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
2. **Choose the footprint.** Take the tool length plus 2 mm of clearance and two end walls, then round up to whole units.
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

The templates run through SolidCraft's MCP `run_script` tool. In any other CAD program, use the dimensions above.

> **Units:** write `mm` on every size in a script. SolidCraft reads bare sizes in the document's units, so a design set to inches turns `0.8` into 0.8 inches.

## Preview images

Every design gets the same style of picture, so sizes are easy to compare.

1. Work in a copy of the design, so the baseplate doesn't end up in the source file.
2. Centre the design on the origin, then run [`templates/preview-baseplate.ts`](templates/preview-baseplate.ts) with one empty grid unit on every side.
3. Hide sketches, the ground grid and the axes.
4. Render at 1400 × 700 from camera position `[150, -260, 210]` looking at `[0, 0, 5]`. For other sizes, keep the direction and move the camera nearer or farther.
5. Save one image with the tool and one without.

| Item | Colour |
|---|---|
| Holder | `#2f6fb4` |
| Tool | `#858b94` |
| Baseplate | `#d9dde3` |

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

In the design's README, include the exact tool and model number, footprint and height, placement, print notes, the main fit parameters, and whether it has been test-printed. Then add it to the table in the [main README](README.md).

## Before publishing

This repo is public. Check files for names, email addresses and local file paths, including inside `.sc` files (they are zip archives) and photo metadata.
