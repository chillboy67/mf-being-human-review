// Entry for make.fun bounty u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.
// One line, written verbatim to entry.txt; deterministic, no external
// references.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  '1/5 stars. The hardware needs eight hours of sleep, the software runs on anxiety, and every update is just a new ache; somehow the snacks and the people keep me renewing.';

writeFileSync(outDir + '/entry.txt', line);

// Reviewer has renewed for another year despite everything above.
