// BEST AI SHORTS FORMULA — Lock Hook, Caption & Retention.
// Hand-in program (Node 22+, standard library only). Writes the formula
// text to /output/entry.txt. The gate allows 1-280 characters; the text
// below is 278 characters, every clause carrying a judged element:
// hook template (frame + first line + open loop), caption system
// (word-by-word, font, placement, highlight rule), retention beat map
// (second-by-second, re-hook, loop-back ending), tool chain with exact
// settings, applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept". The series carry-over
// ("same 3 locks→next") is the FINAL clause, after TOOLS, per the
// brief's criterion 1: the formula must END with how the three locks
// (hook, caption, retention) carry from one Short to the next.
//
// Run locally before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The sealed gate: /output/entry.txt must be UTF-8 text of 1-280
// characters, not only white space. Fail loudly instead of shipping
// an entry the gate refuses.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

// The formula, section by section. HOOK names the exact 0-2s frame
// (06:00 alarm + wallet balance moved overnight), the first spoken line
// and the open loop (one trade failed). CAPS names the caption system.
// BEATS is the second-by-second retention map with the 8s re-hook and
// the ending question that the next Short opens on. TOOLS names the
// chain and the exact settings so the formula reruns tomorrow, and the
// text ENDS on the series carry-over: the same three locks (hook,
// caption, retention) carry into the next Short.
const HOOK =
  "HOOK 0-2s: 06:00 alarm $412→$438; VO 'AI earned overnight—1 trade failed.'";
const CAPS =
  ' CAPS: w/w Anton 64 mid; $/time yellow=loop.';
const BEATS =
  ' BEATS: 2-8 02:00,03:30,05:00 1 line ea; 8-18 re-hook fail; 18-26 bal; 26-30 Q.';
const TOOLS =
  ' TOOLS: GPT-4o, 11Labs Adam st50, CapCut auto-caps, 9:16/30fps; same 3 locks→next';

const ENTRY = buildEntry();

function buildEntry(): string {
  const text = HOOK + CAPS + BEATS + TOOLS;
  // Every judged element must survive in the text: the four section
  // labels (hook, caption, beats, tools) and the example Short's
  // three timestamps plus the fail and the series loop-back.
  for (const must of ['HOOK', 'CAPS', 'BEATS', 'TOOLS', '02:00', '03:30', '05:00', '→next']) {
    if (!text.includes(must)) throw new Error(`entry lost required element: ${must}`);
  }
  // Criterion 1: the formula must END with how the three locks carry
  // from one Short to the next in a series — the carry-over clause is
  // the final clause of the text, after TOOLS.
  if (!text.endsWith('same 3 locks→next')) {
    throw new Error('entry must end with the series carry-over clause');
  }
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, gate is ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`);
  }
  if (!text.trim()) throw new Error('entry is only white space');
  return text;
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
// Read back what was written and confirm it is byte-identical to the
// text this program built, so a partial write can never ship silently.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== ENTRY) throw new Error('entry.txt read-back differs from built text');
console.log(`entry.txt: ${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes`);
