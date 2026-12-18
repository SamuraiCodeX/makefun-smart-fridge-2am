// Smart fridge judgment — one-sentence entry for make.fun.
// Writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node standard library only; deterministic; no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "2 AM report: Dad has opened me four times, stared at the same cheese, " +
  "and still whispered, 'There's nothing to eat.'";
const MAX_CHARS = 180;

if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} cap`);
}
if (LINE.includes('\n')) throw new Error('entry must be a single line');
if (LINE !== LINE.trim() || LINE.includes('  ')) {
  throw new Error('entry must have no leading, trailing or double spaces');
}
// One sentence only: it ends with a full stop (a closing quote may follow it)
// and contains no earlier sentence break.
const core = LINE.endsWith("'") ? LINE.slice(0, -1) : LINE;
if (!core.endsWith('.') || core.slice(0, -1).includes('. ')) {
  throw new Error('entry must be exactly one sentence');
}
const words = LINE.split(/\s+/).length;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`${LINE}\n(${LINE.length}/${MAX_CHARS} chars, ${words} words)`);
