#!/usr/bin/env node
/**
 * Local & CI validator for Zotopie Markdown articles in content/articles/pending/.
 * Usage: node scripts/validate-article.mjs --file <path> [--changed-files f1,f2] [--json]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zotopie-val-'));
const out = path.join(tmp, 'markdownArticle.mjs');
await esbuild({
  entryPoints: [path.join(ROOT, 'src/utils/markdownArticle.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: out,
  logLevel: 'silent',
});
const { normalizeSlug, parseFrontmatter, validateArticleFrontmatter } = await import(pathToFileURL(out).href);
fs.rmSync(tmp, { recursive: true, force: true });

const args = process.argv.slice(2);
let fileArg = '';
let changedFilesArg = '';
let jsonOut = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--file' && args[i + 1]) fileArg = args[++i];
  else if (args[i] === '--changed-files' && args[i + 1]) changedFilesArg = args[++i];
  else if (args[i] === '--json') jsonOut = true;
  else if (!args[i].startsWith('-') && !fileArg) fileArg = args[i];
}

if (!fileArg) {
  console.error('Usage: node scripts/validate-article.mjs <file.md> [--json]');
  process.exit(1);
}

const absFile = path.resolve(ROOT, fileArg);
if (!fs.existsSync(absFile)) {
  console.error(`File not found: ${absFile}`);
  process.exit(1);
}

function collectExistingRoutesAndPublished(currentRelPath) {
  const slugs = new Set();
  const keywords = new Map();

  const scanPages = (dir, prefix = '') => {
    if (!fs.existsSync(dir)) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) scanPages(full, `${prefix}/${ent.name}`);
      else if (ent.isFile() && ent.name.endsWith('.astro') && !ent.name.startsWith('[')) {
        const base = ent.name.replace(/\.astro$/, '');
        slugs.add(normalizeSlug(base === 'index' ? (prefix || '/') : `${prefix}/${base}/`));
      }
    }
  };
  scanPages(path.join(ROOT, 'src', 'pages'));

  const pubDir = path.join(ROOT, 'content', 'articles', 'published');
  if (fs.existsSync(pubDir)) {
    for (const f of fs.readdirSync(pubDir)) {
      if (!f.endsWith('.md')) continue;
      const rel = path.relative(ROOT, path.join(pubDir, f)).replace(/\\/g, '/');
      if (rel === currentRelPath) continue;
      try {
        const { data } = parseFrontmatter(fs.readFileSync(path.join(pubDir, f), 'utf8'));
        if (data.slug) slugs.add(normalizeSlug(String(data.slug)));
        if (data.keyword) keywords.set(String(data.keyword).trim().toLowerCase(), rel);
      } catch {
        // ignore
      }
    }
  }
  return { slugs, keywords };
}

const raw = fs.readFileSync(absFile, 'utf8');
const relPath = path.relative(ROOT, absFile).replace(/\\/g, '/');
const errors = [];
const warnings = [];
let meta = null;
let passedChecks = 0;

if (changedFilesArg) {
  const changed = changedFilesArg.split(',').map((s) => s.trim()).filter(Boolean);
  const forbidden = changed.filter((f) => f.startsWith('src/data/') || f.startsWith('data/'));
  if (forbidden.length > 0) errors.push(`Forbidden data files touched: ${forbidden.join(', ')}`);
  else passedChecks++;
}

try {
  const parsed = parseFrontmatter(raw);
  const v = validateArticleFrontmatter(parsed.data);
  if (!v.valid) errors.push(...v.errors);
  else { meta = v.meta; passedChecks++; }
} catch (e) {
  errors.push(`Frontmatter parse error: ${e.message}`);
}

if (meta) {
  const { slugs, keywords } = collectExistingRoutesAndPublished(relPath);
  if (slugs.has(meta.slug)) errors.push(`Duplicate slug: "${meta.slug}" already exists`);
  else passedChecks++;

  if (keywords.has(meta.keyword.toLowerCase())) {
    errors.push(`Duplicate keyword: "${meta.keyword}" already used in ${keywords.get(meta.keyword.toLowerCase())}`);
  } else {
    passedChecks++;
  }
}

const ok = errors.length === 0;
if (jsonOut) {
  console.log(JSON.stringify({ ok, file: relPath, meta, passedChecks, errors, warnings }, null, 2));
} else {
  if (ok) console.log(`PASS (${passedChecks} checks): ${relPath}`);
  else {
    console.error(`FAIL: ${relPath}`);
    for (const e of errors) console.error(`  - ${e}`);
  }
}
process.exit(ok ? 0 : 1);
