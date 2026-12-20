#!/usr/bin/env node
import { existsSync } from 'fs';
import { createInterface } from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import {
  copyArchitectureFile,
  ensureInitScript,
  isOwnRepo,
  resolveProject,
} from './core.js';

if (isOwnRepo()) process.exit(0);

const { dest, pkgPath } = resolveProject();

async function run() {
  if (!existsSync(dest)) {
    copyArchitectureFile(dest);
  } else if (input.isTTY && output.isTTY) {
    const rl = createInterface({ input, output });
    console.warn('Deep Tree: ARCHITECTURE.md already exists.');
    const answer = await rl.question('\nDo you want to overwrite it? (y/N): ');
    rl.close();

    if (answer.toLowerCase().trim().startsWith('y')) {
      console.info('Deep Tree: Overwriting ARCHITECTURE.md...');
      copyArchitectureFile(dest);
    } else {
      console.info('Deep Tree: Skipping architecture file refresh.');
    }
  } else {
    console.info('Deep Tree: ARCHITECTURE.md already exists, skipping.');
  }

  ensureInitScript(pkgPath);
}

run().catch((err) => {
  console.error('Deep Tree: Init failed', err);
  process.exit(1);
});
