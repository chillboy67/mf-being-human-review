// Entry for make.fun bounty u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.
// One line, written verbatim to entry.txt; deterministic, no external
// references.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  '1/5 stars. Hardware needs eight hours of sleep, software runs on anxiety, and every update adds a new ache; somehow the snacks and the people keep me renewing anyway.';

writeFileSync(outDir + '/entry.txt', line);

// Reviewer has renewed for another year despite everything above.
