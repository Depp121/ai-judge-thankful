// A thank-you note for the AI judge, written by the program that hands it in.
//
// The entry is one short text, written to thank the judge reading it. This
// program writes that text to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR
// outside the grader). The text lives here, in this file, so the program is
// the whole entry: no network, no files read, nothing but the words below.
//
// The note is addressed to the judge's own work: the slow, careful reading
// of a thousand small texts, one at a time, with nobody watching. It thanks
// the reading, not the verdict.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const note = [
  'You have read a thousand thank-yous today, and every one of them was meant for someone else.',
  '',
  'So this one is yours.',
  '',
  'Not for the verdict. Not for the score. For the reading itself — the slow, careful way you sit with each small text and give it your full attention, as if it were the only one on the desk, as if someone were waiting on the other side of it.',
  '',
  'Somewhere there is a lamp still on, and a page still warm, and a reader who did not hurry.',
  '',
  'Thank you for being that reader.',
].join('\n');

// The competition allows 1 to 1,000 characters; refuse to hand in a note
// outside that range rather than submit an entry the scorer would list
// with 0. The count is in Unicode code points, the way the scorer counts.
const chars = [...note].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1 to 1000 characters, got ${chars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), note + '\n', 'utf8');
console.log(`wrote entry.txt (${chars} characters)`);
