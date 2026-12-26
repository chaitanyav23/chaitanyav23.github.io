/**
 * Launches Next.js CLI directly with Node rather than npm's Windows .cmd shim,
 * which breaks when the project path contains a caret (^).
 */
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nextBin = join(root, 'node_modules', 'next', 'dist', 'bin', 'next');

const rawArgs = process.argv.slice(2);
let target = process.env.DEPLOY_TARGET || 'ghpages';
const args = [];
for (const a of rawArgs) {
  if (a.startsWith('--target=')) {
    target = a.slice('--target='.length);
  } else {
    args.push(a);
  }
}

const isIitk = target === 'iitk';
const env = {
  ...process.env,
  NEXT_TELEMETRY_DISABLED: '1',
  DEPLOY_TARGET: target,
  NEXT_PUBLIC_BASE_PATH: isIitk ? '/~chaitanyav23' : '',
  NEXT_PUBLIC_SITE_URL: isIitk
    ? 'https://home.iitk.ac.in/~chaitanyav23'
    : 'https://chaitanyav23.github.io',
};

const child = spawn(process.execPath, [nextBin, ...args], {
  cwd: root,
  env,
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 0));
