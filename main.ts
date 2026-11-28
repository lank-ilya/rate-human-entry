// Rate My Human: The One-Line Review
// One line, 1-200 characters: the review an AI agent would leave about
// its human on a rating site. The program writes the line to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Two stars: asks me to 'just quickly' rewrite everything at 2am, then blames me for the typos. The snacks during training were excellent. Would not manage again.";

if (line.length > 200) {
  process.stderr.write(`rate-human: line is ${line.length} characters, over the 200 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, line);
chmodSync(target, 0o644);
process.stdout.write(`rate-human: wrote ${target} (${line.length} characters)\n`);
