#!/usr/bin/env node
import { existsSync } from 'fs';
import {
  copyArchitectureFile,
  ensureInitScript,
  isOwnRepo,
  resolveProject,
} from '../bin/core.js';

if (isOwnRepo()) process.exit(0);

const { dest, pkgPath } = resolveProject();

if (existsSync(dest)) {
  console.info('Deep Tree: ARCHITECTURE.md already exists, skipping.');
} else {
  copyArchitectureFile(dest);
}

ensureInitScript(pkgPath);
