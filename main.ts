/*
  Hinge: instead of defending itself, the pillow treats the night like a
  workplace grievance and demands compensation for the abuse it endured.
*/
const grievance =
  "This is my formal HR complaint: eight hours of drool, snoring, and being punched into shape, and not one minute of overtime pay.";

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";

Promise.all([import("node:fs"), import("node:path")]).then(([fs, path]) => {
  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(path.join(destination, "entry.txt"), grievance + "\n", "utf8");
  console.log(grievance);
});
