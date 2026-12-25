'use strict';

// One pass, pending space: whitespace after the first real byte is only
// remembered, and emitted as a single space if a real byte follows.
// Leading whitespace never starts the output; trailing whitespace is
// never flushed. State carries across stdin chunks.
let started = false;
let pending = false;
const stdout = process.stdout;

process.stdin.on('data', (chunk) => {
  const out = Buffer.allocUnsafe(chunk.length + 1);
  const n = chunk.length;
  let j = 0;
  for (let i = 0; i < n; i++) {
    const c = chunk[i];
    if (c > 32) {
      if (pending) {
        out[j++] = 32;
        pending = false;
      }
      out[j++] = c;
      started = true;
    } else if (c === 32 || c === 9 || c === 10 || c === 13) {
      if (started) pending = true;
    } else {
      if (pending) {
        out[j++] = 32;
        pending = false;
      }
      out[j++] = c;
      started = true;
    }
  }
  if (j) stdout.write(out.subarray(0, j));
});
