import fs from 'node:fs';
import path from 'node:path';

export type ArticleSite = 'zotopie';
export type ArticleLang = 'en' | 'pt-br' | 'id';
export type ArticleMarket = 'global' | 'en' | 'br' | 'id';

export interface ArticleCrumb { label: string; href: string; }
export interface ArticleFaq { q: string; a: string; }
export interface ArticleLink { label: string; href: string; }

export interface ArticleFrontmatter {
  site: ArticleSite;
  lang: ArticleLang;
  market: ArticleMarket;
  slug: string;
  pairId?: string;
  title: string;
  h1?: string;
  subtitle?: string;
  description: string;
  keyword: string;
  priority?: string;
  affiliate?: boolean;
  crumbs?: ArticleCrumb[];
  faqs?: ArticleFaq[];
  seeAlso?: ArticleLink[];
}

export interface PublishedArticle {
  filename: string;
  meta: ArticleFrontmatter;
  bodyMarkdown: string;
}

function unquote(val: string): string {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\n/g, '\n');
  }
  return s;
}

function parseScalar(raw: string): unknown {
  const s = raw.trim();
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null' || s === '~') return null;
  if (/^-?\d+(\.\d+)?$/.test(s) && !s.startsWith('0.')) return Number(s);
  if (/^0\.\d+$/.test(s)) return s;
  return unquote(s);
}

export function normalizeSlug(slug: string): string {
  let s = slug.trim();
  if (!s.startsWith('/')) s = `/${s}`;
  if (!s.endsWith('/')) s = `${s}/`;
  return s.replace(/\/+/g, '/');
}

export function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error('Missing or malformed YAML frontmatter (--- ... ---)');

  const lines = match[1].split('\n');
  const data: Record<string, unknown> = {};
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) { i++; continue; }
    const topMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!topMatch) { i++; continue; }
    const key = topMatch[1];
    const rest = topMatch[2].trim();
    if (rest !== '') {
      data[key] = parseScalar(rest);
      i++;
      continue;
    }

    const items: unknown[] = [];
    i++;
    while (i < lines.length) {
      const sub = lines[i];
      if (!sub.trim() || sub.trim().startsWith('#')) { i++; continue; }
      if (!/^\s+/.test(sub)) break;
      const itemMatch = sub.match(/^\s+-\s+(.*)$/);
      if (itemMatch) {
        const itemRest = itemMatch[1].trim();
        const kvMatch = itemRest.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
        if (kvMatch) {
          const obj: Record<string, unknown> = {};
          obj[kvMatch[1]] = parseScalar(kvMatch[2]);
          i++;
          while (i < lines.length) {
            const propLine = lines[i];
            if (!propLine.trim() || propLine.trim().startsWith('#')) { i++; continue; }
            if (/^\s+-\s+/.test(propLine) || !/^\s+/.test(propLine)) break;
            const propMatch = propLine.match(/^(\s+)([A-Za-z0-9_]+):\s*(.*)$/);
            if (propMatch) {
              const propIndent = propMatch[1].length;
              const propKey = propMatch[2];
              const propVal = propMatch[3].trim();
              if (propVal === '') {
                const nested: Record<string, unknown> = {};
                i++;
                while (i < lines.length) {
                  const nLine = lines[i];
                  if (!nLine.trim() || nLine.trim().startsWith('#')) { i++; continue; }
                  const nMatch = nLine.match(/^(\s+)([A-Za-z0-9_]+):\s*(.*)$/);
                  if (!nMatch || nMatch[1].length <= propIndent) break;
                  nested[nMatch[2]] = parseScalar(nMatch[3]);
                  i++;
                }
                obj[propKey] = nested;
                continue;
              }
              obj[propKey] = parseScalar(propVal);
            }
            i++;
          }
          items.push(obj);
        } else {
          items.push(parseScalar(itemRest));
          i++;
        }
      } else {
        i++;
      }
    }
    data[key] = items;
  }

  return { data, content: match[2] };
}

export function validateArticleFrontmatter(data: Record<string, unknown>): { valid: boolean; errors: string[]; meta?: ArticleFrontmatter } {
  const errors: string[] = [];
  const site = String(data.site || '').trim();
  if (site !== 'zotopie') errors.push(`Invalid site "${site}", expected "zotopie"`);

  const lang = String(data.lang || '').trim() as ArticleLang;
  if (!['en', 'pt-br', 'id'].includes(lang)) {
    errors.push(`Invalid lang "${lang}" for zotopie (allowed: en, pt-br, id)`);
  }

  const defaultMarket = lang === 'pt-br' ? 'br' : lang === 'id' ? 'id' : 'global';
  const market = String(data.market || defaultMarket).trim() as ArticleMarket;
  if (!['global', 'en', 'br', 'id'].includes(market)) {
    errors.push(`Invalid market "${market}" for zotopie (allowed: global, en, br, id)`);
  }

  const rawSlug = String(data.slug || '').trim();
  if (!rawSlug) errors.push('Missing required field: slug');
  const slug = rawSlug ? normalizeSlug(rawSlug) : '';

  const title = String(data.title || '').trim();
  if (!title) errors.push('Missing required field: title');
  else if (title.length >= 60) errors.push(`Title too long (${title.length} chars, must be < 60)`);

  const description = String(data.description || '').trim();
  if (!description) errors.push('Missing required field: description');
  else if (description.length >= 155) errors.push(`Description too long (${description.length} chars, must be < 155)`);

  const keyword = String(data.keyword || '').trim();
  if (!keyword) errors.push('Missing required field: keyword');

  if (errors.length > 0) return { valid: false, errors };

  const faqs = Array.isArray(data.faqs)
    ? data.faqs.filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object')).map((f) => ({ q: String(f.q || '').trim(), a: String(f.a || '').trim() })).filter((f) => f.q && f.a)
    : undefined;
  const crumbs = Array.isArray(data.crumbs)
    ? data.crumbs.filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object')).map((c) => ({ label: String(c.label || '').trim(), href: String(c.href || '').trim() })).filter((c) => c.label && c.href)
    : undefined;
  const seeAlso = Array.isArray(data.seeAlso)
    ? data.seeAlso.filter((l): l is Record<string, unknown> => Boolean(l && typeof l === 'object')).map((l) => ({ label: String(l.label || '').trim(), href: String(l.href || '').trim() })).filter((l) => l.label && l.href)
    : undefined;

  return {
    valid: true,
    errors: [],
    meta: {
      site: 'zotopie',
      lang,
      market,
      slug,
      pairId: data.pairId ? String(data.pairId).trim() : undefined,
      title,
      h1: data.h1 ? String(data.h1).trim() : title,
      subtitle: data.subtitle ? String(data.subtitle).trim() : undefined,
      description,
      keyword,
      priority: data.priority ? String(data.priority) : '0.7',
      affiliate: Boolean(data.affiliate),
      crumbs,
      faqs,
      seeAlso,
    },
  };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderInline(md: string, affiliate: boolean): string {
  let s = escapeHtml(md);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => {
    const isExt = /^https?:\/\//.test(href);
    const rel = isExt && affiliate ? ' rel="sponsored nofollow noopener noreferrer" target="_blank"' : isExt ? ' rel="noopener noreferrer" target="_blank"' : '';
    return `<a href="${href}"${rel}>${label}</a>`;
  });
  return s;
}

export function renderMarkdownToHtml(md: string, affiliate = false, h1Title?: string): string {
  const cleaned = md.replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  const lines = cleaned.split('\n');
  const out: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  let skippedLeadingH1 = false;

  const closeList = () => {
    if (listType) { out.push(`</${listType}>`); listType = null; }
  };

  const isTableRow = (line: string) => line.startsWith('|') && line.endsWith('|') && line.includes('|');
  const isTableSep = (line: string) => /^\|(?:\s*:?-{3,}:?\s*\|)+$/.test(line);
  const splitTableRow = (line: string) =>
    line.slice(1, -1).split('|').map((c) => c.trim());

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { closeList(); continue; }

    if (line.startsWith('# ') && !line.startsWith('## ')) {
      closeList();
      const headingText = line.slice(2).trim();
      if (!skippedLeadingH1 && h1Title && headingText.toLowerCase() === h1Title.trim().toLowerCase()) {
        skippedLeadingH1 = true;
        continue;
      }
      skippedLeadingH1 = true;
      out.push(`<h2>${renderInline(headingText, affiliate)}</h2>`);
      continue;
    }

    if (line.startsWith('### ')) { closeList(); out.push(`<h3>${renderInline(line.slice(4), affiliate)}</h3>`); continue; }
    if (line.startsWith('## ')) { closeList(); out.push(`<h2>${renderInline(line.slice(3), affiliate)}</h2>`); continue; }

    // Markdown table: header row + separator row + 0+ body rows
    if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1].trim())) {
      closeList();
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i].trim())) {
        rows.push(splitTableRow(lines[i].trim()));
        i++;
      }
      i--; // step back for outer loop increment
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, affiliate)}</th>`).join('')}</tr></thead>`;
      const tbody = rows.length
        ? `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, affiliate)}</td>`).join('')}</tr>`).join('')}</tbody>`
        : '<tbody></tbody>';
      out.push(`<div class="md-table-scroll"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (listType && listType !== 'ul') closeList();
      if (!listType) { out.push('<ul>'); listType = 'ul'; }
      out.push(`<li>${renderInline(line.slice(2), affiliate)}</li>`);
      continue;
    }

    const olMatch = line.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (listType && listType !== 'ol') closeList();
      if (!listType) { out.push('<ol>'); listType = 'ol'; }
      out.push(`<li>${renderInline(olMatch[1], affiliate)}</li>`);
      continue;
    }

    closeList();
    out.push(`<p>${renderInline(line, affiliate)}</p>`);
  }
  closeList();
  return out.join('\n');
}

export function isArticlePreviewBuild(): boolean {
  if (process.env.SITE_ENV === 'production') return false;
  if (process.env.ARTICLE_PREVIEW === '1') return true;
  const cfBranch = (process.env.CF_PAGES_BRANCH || '').trim();
  return Boolean(cfBranch && cfBranch !== 'main');
}

function readArticlesFromDir(dir: string): PublishedArticle[] {
  if (!fs.existsSync(dir)) return [];
  const items: PublishedArticle[] = [];
  for (const name of fs.readdirSync(dir).sort()) {
    if (!name.endsWith('.md')) continue;
    try {
      const { data, content } = parseFrontmatter(fs.readFileSync(path.join(dir, name), 'utf8'));
      const v = validateArticleFrontmatter(data);
      if (v.valid && v.meta) items.push({ filename: name, meta: v.meta, bodyMarkdown: content });
    } catch {
      // skip invalid
    }
  }
  return items;
}

export function loadPublishedArticles(
  dir = path.resolve(process.cwd(), 'content/articles/published'),
  includePending: boolean = isArticlePreviewBuild(),
): PublishedArticle[] {
  const pub = readArticlesFromDir(dir);
  if (!includePending) return pub;
  const seen = new Set(pub.map((a) => a.meta.slug));
  const pendingDir = path.resolve(process.cwd(), 'content/articles/pending');
  for (const a of readArticlesFromDir(pendingDir)) {
    if (!seen.has(a.meta.slug)) {
      seen.add(a.meta.slug);
      pub.push(a);
    }
  }
  return pub;
}
