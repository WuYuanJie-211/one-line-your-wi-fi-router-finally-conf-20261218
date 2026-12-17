import { writeFileSync, readFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Your Wi-Fi Router Finally Confesses: the router speaks for itself.
// The red light is not a fault report. It is a blush of panic
// when the microwave and a video call start at once — and the
// reboot that follows is the router hoping the provider gets blamed.
const LINE =
  "Fine, I'll confess: that blinking red light isn't an error code, it's me panicking — microwave humming and your video call starting at once, and I reboot and hope you blame the provider.";

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Gate: 1..280 characters, exactly one line. Refuse to emit
// anything outside the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry line is ${LINE.length} chars, outside the 1..280 gate`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
// The grader reads as another identity; a strict umask would
// leave this 0600, so force world-readable and verify it stuck.
chmodSync(outFile, 0o644);

const back = readFileSync(outFile, "utf8");
if (back !== LINE + "\n") {
  console.error("read-back differs from the entry line");
  process.exit(1);
}
const mode = statSync(outFile).mode & 0o777;
if (mode !== 0o644) {
  console.error(`output mode is ${mode.toString(8)}, expected 644`);
  process.exit(1);
}
console.log(`ok: ${LINE.length} chars, mode 644 -> ${outFile}`);
