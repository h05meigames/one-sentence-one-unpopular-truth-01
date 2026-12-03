import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth: one brutally honest, slightly
// unpopular truth about everyday life, work, or the internet that
// people quietly agree with — exactly one sentence.
//
// v1: the office is not missed for the work or the people, but for
// the visibility — being seen at a desk is the proof of working that
// remote work took away.
//
// v2 (revision): v1 states the observation but stops before the sting —
// it never says WHY being seen matters. The sharper payoff names the
// motive: looking busy is a substitute for advancement, the closest
// most people ever get to a promotion. Same setup, real consequence.
const line =
  "Nobody misses the office, they miss being seen working, because looking busy is the closest most people ever get to a promotion.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Count Unicode code points (not UTF-16
// units or bytes) and fail loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line must be 1–200 code points, got ${codePoints}`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
