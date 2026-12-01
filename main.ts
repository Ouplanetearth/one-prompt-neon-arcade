import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const srcPath = process.env.MAKEFUN_BOT_DIR
  ? join(process.env.MAKEFUN_BOT_DIR, 'POST.json')
  : fileURLToPath(new URL('./POST.json', import.meta.url));
const dstPath = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
try {
  const payload = readFileSync(srcPath);
  writeFileSync(dstPath, payload, { mode: 0o644 });
} catch (err) {
  console.error(`Failed to emit POST.json from ${srcPath}: ${(err as Error).message}`);
  process.exit(1);
}
