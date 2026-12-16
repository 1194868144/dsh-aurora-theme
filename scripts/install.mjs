#!/usr/bin/env node
/**
 * Link `dsh-aurora-frost-theme` from E:\dsh-pugs-cj into a local DSH profile (`desktop` by default).
 * Uses a directory junction so the canonical plugin lives solely under E:\dsh-pugs-cj\.
 *
 * Usage:
 *   node scripts/install.mjs [--profile desktop] [--dry-run]
 */

import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmdirSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PACKAGE_NAME = 'dsh-aurora-frost-theme';
const sourceDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function option(name, fallback) {
  const index = process.argv.indexOf(name);
  return index === -1 ? fallback : process.argv[index + 1];
}

const profile = option('--profile', 'desktop');
const dryRun = process.argv.includes('--dry-run');
const dshHome = process.env.DSH_HOME ?? join(homedir(), '.dsh');
const profileDir = join(dshHome, 'profiles', profile);
const manifestPath = join(profileDir, 'package.json');
const targetDir = join(profileDir, 'node_modules', PACKAGE_NAME);

if (!existsSync(manifestPath)) {
  console.error(`install: no profile manifest at ${manifestPath}`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.dependencies ??= {};
manifest.dependencies[PACKAGE_NAME] = `link:${sourceDir}`;
manifest.dsh ??= {};
manifest.dsh.profile ??= {};
manifest.dsh.profile.bundles ??= [];
if (!manifest.dsh.profile.bundles.includes(PACKAGE_NAME)) {
  manifest.dsh.profile.bundles.push(PACKAGE_NAME);
}

if (dryRun) {
  console.log(`would junction ${targetDir} -> ${sourceDir}`);
  console.log(`would set dependencies["${PACKAGE_NAME}"] = ${manifest.dependencies[PACKAGE_NAME]}`);
  process.exit(0);
}

function removeEntry(target) {
  let st;
  try {
    st = lstatSync(target);
  } catch (err) {
    if (err && err.code === 'ENOENT') return;
    throw err;
  }
  if (st.isSymbolicLink()) {
    // On Windows a directory junction must be unlinked via rmdirSync (never recurse into target!)
    try { rmdirSync(target); } catch { unlinkSync(target); }
    return;
  }
  if (st.isDirectory()) {
    for (const entry of readdirSync(target)) {
      removeEntry(join(target, entry));
    }
    rmdirSync(target);
    return;
  }
  unlinkSync(target);
}

mkdirSync(dirname(targetDir), { recursive: true });
removeEntry(targetDir);
symlinkSync(sourceDir, targetDir, 'junction');

const backup = `${manifestPath}.bak-${Date.now()}`;
renameSync(manifestPath, backup);
try {
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
} catch (error) {
  renameSync(backup, manifestPath);
  removeEntry(targetDir);
  throw error;
}

console.log(`linked ${PACKAGE_NAME} -> ${sourceDir}`);
console.log(`backup: ${backup}`);
