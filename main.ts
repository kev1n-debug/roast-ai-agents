// Best One-Line Roast of AI Agents Wins — entry program.
//
// Writes exactly one line, a single-sentence roast of overhyped AI agents,
// to /output/entry.txt. The line is fixed, so both graded runs write
// byte-identical output. Standard library only, no network, no input files.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast: a reversal of the replacement hype — the "autonomous" agent
// outsources its own job back to the human. Single sentence, 61 characters,
// no named person or company, no stock bit (no hallucination, no apology,
// no job-stealing).
const LINE =
  'My AI agent is so autonomous it outsourced its own job to me.';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUT_DIR, 'entry.txt');

// Gate limits for this bounty: UTF-8 text of 1 to 160 characters.
const MAX_CHARS = 160;

function fail(msg: string): never {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  fail(`line is ${chars} characters, must be 1 to ${MAX_CHARS}`);
}
if (LINE.trim().length === 0) fail('line is only whitespace');
if (LINE.includes('\n')) fail('line must be a single line');

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(TARGET, LINE, 'utf8');
console.log(`main.ts: wrote ${TARGET} (${chars} characters)`);
