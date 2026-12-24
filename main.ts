// Whitespace Squeezer: one pass over the raw bytes of the input file.
// Spaces and tabs are the only collapsible bytes, and newline is the
// only line break, so UTF-8 text passes through untouched: multi-byte
// sequences contain no ASCII bytes. A pending-space flag defers each
// run until a real byte proves it is interior, which trims both ends
// of every line and collapses interior runs in the same pass. The
// output is never longer than the input, so it is written into a
// same-size buffer and flushed once, exactly, with no added newline.
import { readFileSync, writeSync } from "node:fs";

const data = readFileSync(process.argv[2]);
const out = Buffer.allocUnsafe(data.length);
let w = 0;
let pending = false; // an interior space run is waiting for a real byte
let lineStart = true;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 32 || b === 9) {
    if (!lineStart) pending = true;
  } else if (b === 10) {
    pending = false;
    lineStart = true;
    out[w++] = 10;
  } else {
    if (pending) {
      out[w++] = 32;
      pending = false;
    }
    lineStart = false;
    out[w++] = b;
  }
}
if (w > 0) writeSync(1, out, 0, w);
