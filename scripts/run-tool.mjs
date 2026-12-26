/**
 * Runs local TypeScript compiler directly through Node to avoid Windows ^ shim issues.
 */
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [, , tool, ...args] = process.argv;

const tools = {
  tsc: join(root, 'node_modules', 'typescript', 'bin', 'tsc'),
};

if (!tool || !tools[tool]) {
  console.error(`Unknown tool: ${tool}`);
  process.exit(1);
}

const child = spawn(process.execPath, [tools[tool], ...args], {
  cwd: root,
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 0));
