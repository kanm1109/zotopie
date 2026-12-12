#!/usr/bin/env node
/**
 * Zotopie CI helper: validates pending Markdown article, runs npm run build,
 * checks output HTML (+ optional Lighthouse), and notifies Worker /article-gate/propose.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import http from 'node:http';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zotopie-prop-'));
const out = path.join(tmp, 'markdownArticle.mjs');
await esbuild({
  entryPoints: [path.join(ROOT, 'src/utils/markdownArticle.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: out,
  logLevel: 'silent',
});
const { loadPublishedArticles, normalizeSlug, parseFrontmatter } = await import(pathToFileURL(out).href);
fs.rmSync(tmp, { recursive: true, force: true });

const args = process.argv.slice(2);
let fileArg = '';
let branch = process.env.GITHUB_REF_NAME || '';
let repo = process.env.GITHUB_REPOSITORY || 'kanm1109/zotopie';
let changedFiles = process.env.CHANGED_FILES || '';

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--file' && args[i + 1]) fileArg = args[++i];
  else if (args[i] === '--branch' && args[i + 1]) branch = args[++i];
  else if (args[i] === '--repo' && args[i + 1]) repo = args[++i];
  else if (args[i] === '--changed-files' && args[i + 1]) changedFiles = args[++i];
}

if (!fileArg) {
  console.error('Missing --file <path>');
  process.exit(1);
}
if (!branch) {
  branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
}

// Resolve fileArg: if missing from pending/, check rejected/ and restore to pending/
{
  const normalizedArg = fileArg.replace(/\\/g, '/').replace(/^\/+/, '');
  const absFile = path.resolve(ROOT, normalizedArg);
  if (!fs.existsSync(absFile)) {
    const baseName = path.basename(normalizedArg);
    const rejectedRel = `content/articles/rejected/${baseName}`;
    const rejectedAbs = path.resolve(ROOT, rejectedRel);
    const pendingRel = `content/articles/pending/${baseName}`;
    const pendingAbs = path.resolve(ROOT, pendingRel);
    if (fs.existsSync(rejectedAbs)) {
      fs.mkdirSync(path.dirname(pendingAbs), { recursive: true });
      fs.renameSync(rejectedAbs, pendingAbs);
      fileArg = pendingRel;
      console.log(`Restored rejected article ${rejectedRel} -> ${pendingRel}`);
      if (process.env.GITHUB_ACTIONS === 'true' && process.env.DRY_RUN !== '1') {
        try {
          execFileSync('git', ['config', 'user.name', 'github-actions[bot]'], { cwd: ROOT, stdio: 'pipe' });
          execFileSync('git', ['config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com'], { cwd: ROOT, stdio: 'pipe' });
          execFileSync('git', ['add', rejectedRel, pendingRel], { cwd: ROOT, stdio: 'pipe' });
          execFileSync('git', ['commit', '-m', `chore: restore ${baseName} from rejected to pending [skip ci]`], { cwd: ROOT, stdio: 'pipe' });
          execFileSync('git', ['push', 'origin', `HEAD:${branch}`], { cwd: ROOT, stdio: 'pipe' });
        } catch (gitErr) {
          console.error(`Failed to push restored article to ${branch}: ${gitErr.message}`);
          process.exit(1);
        }
      }
    } else {
      console.error(`Article file not found in pending/ or rejected/: ${fileArg}`);
      process.exit(1);
    }
  } else {
    fileArg = normalizedArg;
  }
}

function cfPagesBranchSlug(branchName) {
  return String(branchName || 'main').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 28).replace(/-+$/, '');
}

let val;
try {
  const vArgs = ['scripts/validate-article.mjs', '--file', fileArg, '--json'];
  if (changedFiles) vArgs.push('--changed-files', changedFiles);
  val = JSON.parse(execFileSync('node', vArgs, { cwd: ROOT, encoding: 'utf8' }));
} catch (err) {
  try { val = JSON.parse(String(err.stdout || '')); }
  catch { val = { ok: false, meta: null, passedChecks: 0, errors: [err.message], warnings: [] }; }
}

const errors = [...(val.errors || [])];
const warnings = [...(val.warnings || [])];
let passedChecks = val.passedChecks || 0;
let perfWarning = '';
const meta = val.meta;

if (val.ok && meta) {
  try {
    execFileSync('npm', ['run', 'build', '--silent'], { cwd: ROOT, env: { ...process.env, ARTICLE_PREVIEW: '1' }, stdio: 'pipe' });
    passedChecks++;
    const relOut = meta.slug === '/' ? 'index.html' : path.join(meta.slug.replace(/^\/+|\/+$/g, ''), 'index.html');
    if (!fs.existsSync(path.join(ROOT, 'dist', relOut))) {
      errors.push(`Build succeeded but output HTML missing at dist/${relOut}`);
    } else {
      passedChecks++;
      // Blocking internal link check (seeAlso, crumbs, markdown links)
      const distDir = path.join(ROOT, 'dist');
      const rawMd = fs.readFileSync(path.resolve(ROOT, fileArg), 'utf8');
      const parsed = parseFrontmatter(rawMd);
      const pendingDir = path.join(ROOT, 'content', 'articles', 'pending');
      const pendingSlugs = new Set();
      if (fs.existsSync(pendingDir)) {
        for (const f of fs.readdirSync(pendingDir)) {
          if (!f.endsWith('.md')) continue;
          try {
            const pd = parseFrontmatter(fs.readFileSync(path.join(pendingDir, f), 'utf8')).data;
            if (pd.slug) pendingSlugs.add(normalizeSlug(String(pd.slug)));
          } catch {}
        }
      }
      const candidates = new Set();
      for (const l of Array.isArray(parsed.data.seeAlso) ? parsed.data.seeAlso : []) {
        if (l && typeof l === 'object' && l.href) candidates.add(String(l.href));
      }
      for (const c of Array.isArray(parsed.data.crumbs) ? parsed.data.crumbs : []) {
        if (c && typeof c === 'object' && c.href) candidates.add(String(c.href));
      }
      for (const m of parsed.content.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
        candidates.add(m[1]);
      }
      for (const m of parsed.content.matchAll(/href=["']([^"']+)["']/g)) {
        candidates.add(m[1]);
      }
      const broken = [];
      for (const rawHref of candidates) {
        const clean = rawHref.split('#')[0].split('?')[0].trim();
        if (!clean || /^(mailto:|tel:|javascript:)/i.test(clean)) continue;
        let pathname = clean;
        if (/^https?:\/\//i.test(clean)) {
          if (!clean.startsWith('https://zotopie.com')) continue;
          pathname = clean.slice('https://zotopie.com'.length) || '/';
        }
        if (!pathname.startsWith('/')) continue;
        const norm = normalizeSlug(pathname);
        if (norm !== meta.slug && pendingSlugs.has(norm)) {
          broken.push(`${pathname} (unpublished)`);
          continue;
        }
        const stripped = pathname.replace(/^\/+|\/+$/g, '');
        const asDir = stripped ? path.join(distDir, stripped, 'index.html') : path.join(distDir, 'index.html');
        const asFile = stripped ? path.join(distDir, stripped) : path.join(distDir, 'index.html');
        if (!fs.existsSync(asDir) && !(fs.existsSync(asFile) && fs.statSync(asFile).isFile())) {
          broken.push(pathname);
        }
      }
      if (broken.length > 0) {
        errors.push(`Link nội bộ hỏng / chưa đăng: ${broken.join(', ')}`);
      } else {
        passedChecks++;
      }
    }
  } catch (e) {
    errors.push(`Build failed: ${String(e.stderr || e.message).slice(0, 200)}`);
  }
}

if (errors.length === 0 && meta && process.env.SKIP_LIGHTHOUSE !== '1') {
  try {
    execFileSync('which', ['lighthouse'], { stdio: 'ignore' });
    const distDir = path.join(ROOT, 'dist');
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
      if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
      res.writeHead(200);
      fs.createReadStream(filePath).pipe(res);
    });
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const port = server.address().port;
    const lhOut = `/tmp/lh-zoto-${Date.now()}.json`;
    try {
      execFileSync('lighthouse', [`http://127.0.0.1:${port}${meta.slug}`, '--output=json', `--output-path=${lhOut}`, '--chrome-flags=--headless --no-sandbox', '--only-categories=performance,accessibility', '--quiet'], { stdio: 'pipe', timeout: 60000 });
      const lh = JSON.parse(fs.readFileSync(lhOut, 'utf8'));
      const a11y = Math.round((lh.categories?.accessibility?.score ?? 0) * 100);
      const perf = Math.round((lh.categories?.performance?.score ?? 0) * 100);
      if (a11y < 100) errors.push(`Lighthouse Accessibility ${a11y}/100 (< 100 hard block)`);
      else passedChecks++;
      if (perf < 90) perfWarning = `Lighthouse Performance: ${perf}/100 (dưới ngưỡng 90, chỉ cảnh báo)`;
    } finally {
      server.close();
      if (fs.existsSync(lhOut)) fs.unlinkSync(lhOut);
    }
  } catch {
    // lighthouse CLI not installed
  }
}

const altUrls = [];
if (meta?.pairId) {
  for (const a of loadPublishedArticles(path.join(ROOT, 'content', 'articles', 'published'))) {
    if (a.meta.pairId === meta.pairId && normalizeSlug(a.meta.slug) !== meta.slug) {
      altUrls.push(`https://zotopie.com${normalizeSlug(a.meta.slug)}`);
    }
  }
}

let infraError = false;
const previewUrl = `https://${cfPagesBranchSlug(branch)}.zotopie.pages.dev${meta?.slug || '/'}`;
if (errors.length === 0 && meta?.slug && process.env.DRY_RUN !== '1') {
  let previewOk = false;
  let lastStatus = 0;
  for (let attempt = 0; attempt < 18; attempt++) {
    try {
      const pr = await fetch(previewUrl, { method: 'GET', redirect: 'manual' });
      lastStatus = pr.status;
      if (pr.status === 200) {
        const html = await pr.text();
        if (!meta.title || html.includes(meta.title) || html.includes(meta.h1 || '')) {
          previewOk = true;
          break;
        }
      }
    } catch {
      lastStatus = 0;
    }
    if (attempt < 17) await new Promise((r) => setTimeout(r, 10000));
  }
  if (!previewOk) {
    infraError = true;
    errors.push(`Link xem trước chưa mở được (HTTP ${lastStatus || 'timeout'}) tại ${previewUrl}`);
  } else {
    passedChecks++;
  }
}

const runUrl = process.env.GITHUB_RUN_ID ? `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : '';
const id = crypto.createHash('sha1').update(`zotopie:${branch}:${fileArg}`).digest('hex').slice(0, 16);
const payload = {
  id,
  ok: errors.length === 0,
  infraError,
  runUrl,
  site: 'zotopie',
  repo,
  branch,
  filePath: fileArg.replace(/\\/g, '/'),
  market: meta?.market || 'global',
  lang: meta?.lang || 'en',
  slug: meta?.slug || '/',
  title: meta?.title || fileArg,
  keyword: meta?.keyword || '',
  altUrls,
  previewUrl,
  passedChecks,
  errors,
  warnings,
  perfWarning,
  note: meta?.affiliate ? 'Bài Zotopie (có gắn affiliate)' : 'Sẵn sàng đăng',
};

const workerUrl = (process.env.CHANNEL_WORKER_URL || '').replace(/\/+$/, '');
const secret = process.env.ARTICLE_GATE_SECRET_ZOTOPIE || process.env.CHANNEL_PREVIEW_SECRET || '';
if (!workerUrl || !secret) {
  console.error('Missing CHANNEL_WORKER_URL or ARTICLE_GATE_SECRET_ZOTOPIE');
  process.exit(1);
}

const res = await fetch(`${workerUrl}/article-gate/propose`, {
  method: 'POST',
  headers: { 'content-type': 'application/json', authorization: `Bearer ${secret}` },
  body: JSON.stringify(payload),
});
if (!res.ok) {
  console.error(`Worker /article-gate/propose failed (HTTP ${res.status}): ${await res.text()}`);
  process.exit(1);
}
console.log('Proposed to Telegram:', await res.text());
process.exit(payload.ok ? 0 : 1);
