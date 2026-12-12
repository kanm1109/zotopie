import assert from 'node:assert/strict';
import fs from 'node:fs';
import { renderMarkdownToHtml } from '../src/utils/markdownArticle.ts';

// 1. Duplicate leading H1 skipped
const withH1 = `# My Title\n\n## Section\nBody`;
const h1Out = renderMarkdownToHtml(withH1, false, 'My Title');
assert.ok(!h1Out.includes('My Title'), 'Duplicate leading H1 should be skipped');
assert.ok(h1Out.includes('<h2>Section</h2>'), 'H2 should render');

// 2. Markdown table (thead/tbody + horizontal scroll wrapper)
const tableMd = [
  '| Tool | Plan | Fee |',
  '| --- | :--- | ---: |',
  '| Linktree | Pro | $17/mo |',
  '| Beacons | Free | 9% |',
].join('\n');
const tableOut = renderMarkdownToHtml(tableMd);
assert.ok(tableOut.includes('<div class="md-table-scroll"><table><thead><tr><th>Tool</th><th>Plan</th><th>Fee</th></tr></thead><tbody><tr><td>Linktree</td><td>Pro</td><td>$17/mo</td></tr><tr><td>Beacons</td><td>Free</td><td>9%</td></tr></tbody></table></div>'), 'Table should render thead/tbody inside .md-table-scroll');

// 3. Numbered list + paragraph immediately after without blank line
const olMd = [
  '1. First item',
  '2. Second item',
  'Paragraph right after list',
].join('\n');
const olOut = renderMarkdownToHtml(olMd);
assert.ok(olOut.includes('<ol>\n<li>First item</li>\n<li>Second item</li>\n</ol>\n<p>Paragraph right after list</p>'), 'Paragraph after <ol> must not be merged into list');

// 4. Bullet list + paragraph immediately after without blank line
const ulMd = [
  '- Alpha',
  '* Beta',
  'After bullet',
].join('\n');
const ulOut = renderMarkdownToHtml(ulMd);
assert.ok(ulOut.includes('<ul>\n<li>Alpha</li>\n<li>Beta</li>\n</ul>\n<p>After bullet</p>'), 'Paragraph after <ul> must not be merged into list');

// 5. Bold, italic, links (affiliate vs internal), HTML comments stripped
const inlineMd = `<!-- hidden comment -->\n**Bold** and *italic* and [Zotopie](https://example.com/deal) and [Calc](/tools/calc/).`;
const inlineOut = renderMarkdownToHtml(inlineMd, true);
assert.ok(!inlineOut.includes('hidden comment'), 'HTML comment must be stripped');
assert.ok(inlineOut.includes('<strong>Bold</strong>'), 'Bold must render');
assert.ok(inlineOut.includes('<em>italic</em>'), 'Italic must render');
assert.ok(inlineOut.includes('href="https://example.com/deal" rel="sponsored nofollow noopener noreferrer" target="_blank"'), 'External affiliate link must have sponsored nofollow');
assert.ok(inlineOut.includes('<a href="/tools/calc/">Calc</a>'), 'Internal link must stay clean');

// 6. Real published article check
const realMd = fs.readFileSync('content/articles/published/best-link-in-bio-for-photographers.md', 'utf8');
const body = realMd.replace(/^---[\s\S]*?---\n?/, '');
const realOut = renderMarkdownToHtml(body, true, 'Best Link-in-Bio Tools for Photographers (2026)');
assert.ok(!realOut.includes('<p># Best Link-in-Bio'), 'Photographers article should not have raw # in <p>');
assert.ok(realOut.includes('<ol>'), 'Photographers article should render numbered ranking criteria as <ol>');
assert.ok(realOut.includes('<strong>For:</strong>'), 'Photographers article should render bold labels');

console.log('test-markdown-article: ALL PASSED');
