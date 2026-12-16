#!/usr/bin/env node
/**
 * Unlink `dsh-aurora-frost-theme` from a local DSH profile (`desktop` by default).
 *
 * Usage:
 *   node scripts/uninstall.mjs [--profile desktop]
 */

import { existsSync, lstatSync, readFileSync, renameSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const PACKAGE_NAME = 'dsh-aurora-frost-theme';
function option(name, fallback) {
  const index = process.argv.indexOf(name);
  return index === -1 ? fallback : process.argv[index + 1];
}

const profile = option('--profile', 'desktop');
const dshHome = process.env.DSH_HOME ?? join(homedir(), '.dsh');
const profileDir = join(dshHome, 'profiles', profile);
const manifestPath = join(profileDir, 'package.json');
const targetDir = join(profileDir, 'node_modules', PACKAGE_NAME);

if (existsSync(manifestPath)) {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  let changed = false;
  if (manifest.dependencies && PACKAGE_NAME in manifest.dependencies) {
    delete manifest.dependencies[PACKAGE_NAME];
    changed = true;
  }
  if (Array.isArray(manifest.dsh?.profile?.bundles)) {
    const filtered = manifest.dsh.profile.bundles.filter((item) => item !== PACKAGE_NAME);
    if (filtered.length !== manifest.dsh.profile.bundles.length) {
      manifest.dsh.profile.bundles = filtered;
      changed = true;
    }
  }
  if (changed) {
    const backup = `${manifestPath}.bak-uninstall-${Date.now()}`;
    renameSync(manifestPath, backup);
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`removed ${PACKAGE_NAME} from ${manifestPath} (backup: ${backup})`);
  }
}

try {
  const st = lstatSync(targetDir);
  if (st.isSymbolicLink() || st.isDirectory()) rmdirSync(targetDir);
  else unlinkSync(targetDir);
} catch (err) {
  if (!err || err.code !== 'ENOENT') throw err;
}
console.log(`unlinked ${PACKAGE_NAME} from ${profileDir}`);
