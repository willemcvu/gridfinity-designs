// Starter holder in the house style: Gridfinity feet, a block, and one groove
// for a round tool lying along X, closed at the -X end.
// Run it with SolidCraft's run_script MCP tool in an empty design.
const COLS = 3, ROWS = 1;          // footprint in 42 mm units
const HEIGHT_U = 4;                // height in 7 mm units, feet included
const TOOL_D = 25.4;               // tool diameter
const NAME = "Holder";

const U = 42, mm = (n: number) => `${n} mm`;   // always write units: bare sizes follow the document's units
const L = COLS * U - 0.5, W = ROWS * U - 0.5, H = HEIGHT_U * 7;
const x0 = -(COLS - 1) * U / 2, y0 = -(ROWS - 1) * U / 2;   // centre of the first cell
const volume = () => (inspect.measure({}) as any).bodies.find((b: any) => b.name === NAME).volume_mm3;

parameters.add({ name: "tool_d", expression: mm(TOOL_D) });
parameters.add({ name: "clr", expression: "0.5 mm" });       // clearance per side
parameters.add({ name: "end_wall", expression: "4.5 mm" });
parameters.add({ name: "end_r", expression: "1.5 mm" });     // inside corner radius
parameters.add({ name: "axis_z", expression: `${mm(H)} - 3.5 mm` });  // walls rise 3.5 mm past the tool's centre

function rounded(name: string, cx: number, cy: number, lx: number, ly: number, r: number, z: number) {
  sketch.create({ plane: "XY", offset: mm(z), name });
  sketch.rectangle.rounded({ p0: [mm(cx - lx / 2), mm(cy - ly / 2)], p1: [mm(cx + lx / 2), mm(cy + ly / 2)], radius: mm(r) });
  sketch.finish({});
}

// Block above the feet
rounded("Outline", 0, 0, L, W, 3.75, 4.75);
solid.extrude({ distance: mm(H - 4.75), operation: "new", name: "Block", body_name: NAME });

// One standard foot, repeated for every cell
rounded("Foot a", x0, y0, 35.6, 35.6, 0.8, 0);
rounded("Foot b", x0, y0, 37.2, 37.2, 1.6, 0.8);
rounded("Foot c", x0, y0, 37.2, 37.2, 1.6, 2.6);
rounded("Foot d", x0, y0, 41.5, 41.5, 3.75, 4.75);
const feet: string[] = [];
for (const [a, b] of [["c", "d"], ["b", "c"], ["a", "b"]]) {
  feet.push(`Foot ${a}${b}`);
  solid.loft({ sections: [{ sketch: `Foot ${a}` }, { sketch: `Foot ${b}` }], operation: "join", targets: [NAME], name: `Foot ${a}${b}` });
}
if (COLS * ROWS > 1)
  solid.pattern.rectangular({ features: feet, dir1: [1, 0, 0], count1: COLS, spacing1: mm(U), dir2: [0, 1, 0], count2: ROWS, spacing2: mm(U), name: "Feet" });
expect({ bodies: 1 });
const blank = volume();

// Groove: a slot profile gives a round bottom and straight walls, open at the top
const R = TOOL_D / 2 + 0.5, wallX = -L / 2 + 4.5;
check(H - 3.5 - R >= 6.5, "keep at least 1.75 mm of floor above the feet: raise HEIGHT_U");
check(W / 2 - R >= 3, "keep side walls at least 3 mm thick: raise ROWS");
sketch.create({ plane: "YZ", offset: `${mm(-L / 2)} + end_wall`, name: "Groove profile" });
sketch.slot.center_to_center({ p0: ["0 mm", "axis_z"], p1: ["0 mm", "axis_z + 40 mm"], width: "tool_d + 2*clr" });
check((sketch.solve({}) as any).dof === 0, "groove sketch is fully defined");
sketch.finish({});
solid.extrude({ distance: mm(L), operation: "cut", targets: [NAME], name: "Groove" });

// Inside radius first, then the lead-in chamfer
solid.fillet({ body: NAME, edges: [[wallX, 0, H - 3.5 - R]], radius: "end_r", name: "End corner" });
solid.chamfer({ body: NAME, edges: [[2, R, H], [2, -R, H], [wallX, 0, H]], distance: "0.8 mm", name: "Lead-in" });

appearance.assign({ bodies: [NAME], color: "#5a5d62" }); // neutral; metric "#2f6fb4", SAE "#b43a3a"
browser.visibility({ visible: false, folder: "sketches" });
expect({ bodies: 1, bbox: { min: [-L / 2, -W / 2, 0], max: [L / 2, W / 2, H] } });
({ blank_mm3: blank, finished_mm3: volume() })
