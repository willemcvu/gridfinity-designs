# Extendable breaker bar holder

Gridfinity holder for the Quinn 1/2 in. drive extendable breaker bar ([Harbor Freight 58627](https://www.harborfreight.com/12-in-drive-extendable-breaker-bar-58627.html)), stored flat and fully collapsed (16 in. long).

![Breaker bar in its two holders on a Gridfinity baseplate](images/with-bar.png)

*Shown on a 12×3 baseplate for scale (42 mm per square). The baseplate is not included.*

Two separate 3×1 holders support the ends of the bar and leave the middle open to grab. Walls at both ends keep the bar within the 10-unit footprint. The head holder follows the shape of the locking collar, which stops the bar sliding lengthwise.

> **Status:** not test-printed yet. The fit has only been checked in CAD, against a simplified model of the bar.

## Files

| File | Contents |
|---|---|
| `head-holder.stl` | Holder for the collar, fork and drive end |
| `grip-holder.stl` | Holder for the knurled grip end |
| `breaker-bar-holder.step` | Both holders, in position |
| `breaker-bar-holder.sc` | Parametric SolidCraft source, including the bar model |

![The two empty holders on the baseplate](images/holders.png)

## Size

- Each holder: 3×1 units, 4u tall (125.5 × 41.5 × 28 mm)
- Installed: 10×1 units (419.5 mm long), with **4 empty units** between the holders
- Height with the bar in place: about 41.5 mm from the bottom of the feet

## Printing

- Print one of each, feet down. They are designed to print without supports.
- No magnets or screws.

## Placement

Put the holders in line on the baseplate with 4 empty units between them and their closed ends facing outward.

## Adjusting the fit

Main parameters in the `.sc` file:

| Parameter | Value | Meaning |
|---|---|---|
| `clr` | 0.5 mm | Clearance per side on the shaft and collar |
| `grip_clr` | 0.8 mm | Clearance per side on the grip |
| `end_gap` | 1 mm | Lengthwise clearance at the bar ends and collar |
| `shaft_d` | 25.4 mm | Shaft diameter |
| `collar_d` | 33.909 mm | Collar diameter |
| `collar_nose_d` | 27.2 mm | Small end of the collar chamfer (estimated from a photo) |
| `bar_len` | 406.4 mm | Collapsed length of the bar |

This is an unofficial design, not affiliated with Harbor Freight or Quinn.
