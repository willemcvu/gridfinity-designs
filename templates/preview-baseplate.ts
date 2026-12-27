// Light Gridfinity baseplate for preview images only (not a printable part).
// Run it with SolidCraft's run_script MCP tool in a COPY of the finished design,
// with the design centred on the origin and its feet on Z = 0.
// Set COLS and ROWS to the design's footprint plus one empty unit on every side.
const COLS = 12, ROWS = 3;

const U = 42, NAME = "PREVIEW baseplate", mm = (n: number) => `${n} mm`;
const x0 = -(COLS - 1) * U / 2, y0 = -(ROWS - 1) * U / 2; // centre of the first cell
function square(name: string, size: number, r: number, z: number) {
  sketch.create({ plane: "XY", offset: mm(z), name });
  sketch.rectangle.rounded({ p0: [mm(x0 - size / 2), mm(y0 - size / 2)], p1: [mm(x0 + size / 2), mm(y0 + size / 2)], radius: mm(r) });
  sketch.finish({});
}
square("PREVIEW a", 36.3, 1.15, 0);
square("PREVIEW b", 37.7, 1.85, 0.7);
square("PREVIEW c", 37.7, 1.85, 2.5);
square("PREVIEW d", 41.6, 3.8, 4.45);
solid.box({ length: mm(COLS * U), width: mm(ROWS * U), height: mm(6.45), corner: [mm(-COLS * U / 2), mm(-ROWS * U / 2), mm(-2)], operation: "new", name: "PREVIEW slab", body_name: NAME });
const cuts: string[] = [];
for (const [a, b] of [["a", "b"], ["b", "c"], ["c", "d"]]) {
  cuts.push(`PREVIEW cut ${a}${b}`);
  solid.loft({ sections: [{ sketch: `PREVIEW ${a}` }, { sketch: `PREVIEW ${b}` }], operation: "cut", targets: [NAME], name: `PREVIEW cut ${a}${b}` });
}
solid.pattern.rectangular({ features: cuts, dir1: [1, 0, 0], count1: COLS, spacing1: mm(U), dir2: [0, 1, 0], count2: ROWS, spacing2: mm(U), name: "PREVIEW cells" });
appearance.assign({ bodies: [NAME], color: "#d9dde3" });
browser.visibility({ visible: false, folder: "sketches" });
browser.visibility({ visible: true, folder: "bodies" });
