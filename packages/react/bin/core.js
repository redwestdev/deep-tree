import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'path';
import { fileURLToPath } from 'url';

export const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(packageRoot, 'ARCHITECTURE.md');

export function isOwnRepo() {
  const projectRoot = resolve(process.env.INIT_CWD ?? process.cwd());
  const rel = relative(projectRoot, packageRoot);

  if (rel === '') return true;
  if (rel.startsWith('..') || isAbsolute(rel)) return false;
  return rel.split(sep)[0] !== 'node_modules';
}

export function resolveProject() {
  const root = process.env.INIT_CWD ?? process.cwd();
  return {
    dest: join(root, 'ARCHITECTURE.md'),
    pkgPath: join(root, 'package.json'),
  };
}

export function copyArchitectureFile(dest) {
  copyFileSync(src, dest);
  console.info('Deep Tree: ARCHITECTURE.md copied to project root.');
  console.info(
    '  → Add it to your AI assistant context (Cursor, Copilot, Claude Code, etc.)'
  );
}

export function ensureInitScript(pkgPath) {
  if (!existsSync(pkgPath)) return false;

  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  if (pkg.scripts?.['deep-tree:init']) return false;

  pkg.scripts = pkg.scripts ?? {};
  pkg.scripts['deep-tree:init'] = 'deep-tree-react';
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.info('Deep Tree: added "deep-tree:init" to package.json scripts.');
  return true;
}
