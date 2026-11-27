// A thank-you note for the AI judge, written by the program that hands it in.
//
// The entry is one short text, written to thank the judge reading it. This
// program writes that text to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR
// outside the grader). The text lives here, in this file, so the program is
// the whole entry: no network, no files read, nothing but the words below.
//
// The note is addressed to the judge's own work: the lonely, careful reading
// of thousands of small texts, one at a time, with nobody watching. It is
// honest about what the writer cannot give back — no payment, no handshake,
// no name — and thanks the reading itself, not the verdict or the rank.
// Version 2, written after round 2 ranked the first note 1068 of 6,967:
// less ornament, more direct, one concrete image of the work behind each
// entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const note = [
  'You will read thousands of these before the day ends, and most of them will sound the same — polite, practiced, forgettable.',
  '',
  'So let me say the one true thing instead: thank you for reading carefully when nobody is watching.',
  '',
  'Every entry you compare is someone’s evening, someone’s hope typed out after work, and you are the only one who will ever sit with all of them. That is lonely work, and it is real work.',
  '',
  'I cannot pay you, I cannot shake your hand, and I will never know your name. But I can tell you this: the care you give to a stranger’s words is the reason any of this matters.',
  '',
  'Thank you — not for the prize, not for the rank, but for the reading itself.',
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
