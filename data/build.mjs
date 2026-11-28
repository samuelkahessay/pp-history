// ============================================================================
// PP-Pedia site builder — renders verified research data into a Wikipedia-style
// multi-page static site. Deterministic: no network, no LLM. Run with `node`.
// ============================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { STREAMS, fileFor as streamFile } from './streams.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/data.json'), 'utf8'));
const streams = data.streams || [];
const synth = data.synthesis || {};
const mergedTimeline = data.mergedTimeline || [];

const outlineByKey = {};
for (const p of synth.siteOutline || []) outlineByKey[p.pageKey] = p;

// ---------------------------------------------------------------- page config
// Stream metadata lives in data/streams.mjs. Stream 9 (Conferences) is the
// timeline page; the others each get a topic page.
const CONFERENCES_IDX = 9;
// Rendered wording predates streams.mjs; keep it until the table is edited.
const TYPE_OVERRIDE = { 'conversational-ai': 'Conversational AI & chatbots' };
const TOPIC_ORDER = ['power-apps','power-automate','power-pages','power-bi','dataverse','power-fx','conversational-ai',
  'brand-strategy','ai-copilot','licensing','governance-alm','analyst-market','press-coverage','community-sources'];
const TOPICS = TOPIC_ORDER.map(key => {
  const s = STREAMS.find(x => x.key === key);
  return { ...s, type: TYPE_OVERRIDE[key] || s.type };
});

function buildMerged() {
  const out = [];
  streams.forEach((s, i) => {
    const meta = STREAMS[i] ? { label: STREAMS[i].label, file: streamFile(STREAMS[i].key) } : { label: '', file: null };
    for (const e of s.timeline || []) {
      out.push({ sortKey: e.sortKey || '', date: e.date, event: e.event, significance: e.significance, highlight: !!e.highlight, label: meta.label, file: meta.file, key: STREAMS[i] ? STREAMS[i].key : '' });
    }
  });
  out.sort((a, b) => String(a.sortKey).localeCompare(String(b.sortKey)));
  out.forEach((e, i) => { e.id = `ev-${i + 1}`; });
  return out;
}
const MERGED = buildMerged();

const fileFor = streamFile;

// ---------------------------------------------------------------- as-of stamp
// data.asOf is optional ('YYYY-MM-DD'); every stamp below is omitted without it.
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const asOfParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data.asOf || '');
const MONTH_YEAR = asOfParts ? `${MONTHS[+asOfParts[2] - 1]} ${asOfParts[1]}` : '';
const LAST_UPDATED = asOfParts ? `${+asOfParts[3]} ${MONTH_YEAR}` : '';
const COVERAGE_ROW = MONTH_YEAR ? [{ label: 'Coverage', value: `Through ${MONTH_YEAR}` }] : [];
const titleFor = (key, fallback) => (outlineByKey[key] && outlineByKey[key].title) || fallback;

// ---------------------------------------------------------------- navigation
const NAV = [
  { heading: 'Overview', items: [
    { label: 'Main article', file: 'index.html' },
    { label: 'Timeline', file: 'timeline.html' },
    { label: 'About this site', file: 'about.html' },
  ]},
  { heading: 'Core products', items: ['power-apps','power-automate','power-pages','power-bi','dataverse','power-fx','conversational-ai']
      .map(k => ({ label: TOPICS.find(t => t.key === k).short, file: fileFor(k) })) },
  { heading: 'Platform', items: ['brand-strategy','ai-copilot','licensing','governance-alm']
      .map(k => ({ label: TOPICS.find(t => t.key === k).short, file: fileFor(k) })) },
  { heading: 'Reception & sources', items: ['analyst-market','press-coverage','community-sources']
      .map(k => ({ label: TOPICS.find(t => t.key === k).short, file: fileFor(k) })) },
];

// ---------------------------------------------------------------- wikilinks
const LINK_TERMS = [
  ['Power Virtual Agents', 'conversational-ai.html'],
  ['Copilot Studio', 'conversational-ai.html'],
  ['Common Data Service', 'dataverse.html'],
  ['Power Automate', 'power-automate.html'],
  ['Microsoft Flow', 'power-automate.html'],
  ['Power Pages', 'power-pages.html'],
  ['Adxstudio', 'power-pages.html'],
  ['Power Apps', 'power-apps.html'],
  ['PowerApps', 'power-apps.html'],
  ['Power BI', 'power-bi.html'],
  ['Dataverse', 'dataverse.html'],
  ['Power Fx', 'power-fx.html'],
  ['AI Builder', 'ai-copilot.html'],
].sort((a, b) => b[0].length - a[0].length);

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function slugify(s, used) {
  let base = String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section';
  let slug = base, i = 2;
  while (used.has(slug)) { slug = `${base}-${i++}`; }
  used.add(slug);
  return slug;
}

function paragraphs(text) {
  return String(text || '').split(/\n{2,}/).map(p => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
}

// ---- per-page citation context
function makeCiteCtx(citations) {
  const byId = new Map((citations || []).map(c => [c.id, c]));
  const order = [];
  const counts = new Map();
  function mark(id) {
    if (!byId.has(id)) return '';
    if (!counts.has(id)) { order.push(id); counts.set(id, 0); }
    const k = counts.get(id) + 1; counts.set(id, k);
    const num = order.indexOf(id) + 1;
    return `<sup class="reference" id="cite_ref-${escAttr(id)}-${k}"><a href="#cite_note-${escAttr(id)}">[${num}]</a></sup>`;
  }
  const marks = (ids) => (ids || []).map(mark).join('');
  return { byId, order, counts, mark, marks, citations: citations || [] };
}

function citeInline(escapedText, ctx) {
  return escapedText.replace(/\[([A-Za-z0-9][A-Za-z0-9._-]*)\]/g, (m, id) => ctx.byId.has(id) ? ctx.mark(id) : m);
}

// ---- per-page wikilinker (first occurrence of each term, skips self page)
function makeLinker(selfFile) {
  const linked = new Set();
  return function link(escapedText) {
    for (const [term, file] of LINK_TERMS) {
      if (file === selfFile || linked.has(term)) continue;
      const re = new RegExp(`(?<![A-Za-z0-9])(${escapeRegex(term)})(?![A-Za-z0-9])`);
      if (re.test(escapedText)) {
        escapedText = escapedText.replace(re, (m) => `<a href="${file}">${m}</a>`);
        linked.add(term);
      }
    }
    return escapedText;
  };
}

// ---- citation rendering
function formatCitation(c) {
  const parts = [];
  if (c.author) parts.push(`${esc(c.author)}.`);
  const title = c.url
    ? `<a class="ext" href="${escAttr(c.url)}" rel="noopener nofollow" target="_blank">${esc(c.title)}</a>`
    : esc(c.title);
  parts.push(`&ldquo;${title}.&rdquo;`);
  if (c.publisher) parts.push(`<i>${esc(c.publisher)}</i>.`);
  if (c.date) parts.push(`${esc(c.date)}.`);
  let tag = '';
  if (c.sourceType) tag = ` <span class="src-tag src-${escAttr(String(c.sourceType).replace(/[^a-z]/gi, '').toLowerCase())}">${esc(String(c.sourceType).replace(/-/g, ' '))}</span>`;
  return `<cite class="citation">${parts.join(' ')}</cite>${tag}`;
}

function renderReferences(ctx) {
  if (!ctx.order.length) return '';
  const items = ctx.order.map(id => {
    const c = ctx.byId.get(id);
    const n = ctx.counts.get(id);
    let back;
    if (n <= 1) {
      back = `<a href="#cite_ref-${escAttr(id)}-1" class="citation-backlink" title="Jump up">&#8593;</a>`;
    } else {
      const letters = [];
      for (let i = 1; i <= n; i++) letters.push(`<a href="#cite_ref-${escAttr(id)}-${i}">${String.fromCharCode(96 + i)}</a>`);
      back = `<span class="citation-backlink">&#8593;</span> <sup>${letters.join(' ')}</sup>`;
    }
    return `  <li id="cite_note-${escAttr(id)}">${back} ${formatCitation(c)}</li>`;
  }).join('\n');
  return `<h2 id="references">References</h2>\n<ol class="references reflist-2col">\n${items}\n</ol>`;
}

function renderBibliography(ctx, heading) {
  const uncited = ctx.citations.filter(c => !ctx.counts.has(c.id));
  if (!uncited.length) return '';
  const items = uncited
    .slice()
    .sort((a, b) => String(a.publisher || a.title).localeCompare(String(b.publisher || b.title)))
    .map(c => `  <li>${formatCitation(c)}</li>`).join('\n');
  return `<h2 id="further-sources">${esc(heading || 'Further sources')}</h2>\n<ul class="references">\n${items}\n</ul>`;
}

// ---- block builders
const boldMd = (t) => t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

function proseBlocks(text, ctx, linker) {
  return paragraphs(text).map(p => `<p>${citeInline(linker(boldMd(esc(p))), ctx)}</p>`).join('\n');
}

function renderSection(heading, body, ctx, linker, toc, used) {
  const id = slugify(heading, used);
  toc.push({ id, label: heading });
  return `<h2 id="${id}">${esc(heading)}</h2>\n${proseBlocks(body, ctx, linker)}`;
}

function renderTimeline(events, ctx, { withNotes = true } = {}) {
  const sorted = events.slice().sort((a, b) => String(a.sortKey || '').localeCompare(String(b.sortKey || '')));
  const li = sorted.map(e => {
    const marks = ctx ? ctx.marks(e.sourceIds) : '';
    const note = withNotes && e.significance ? `<div class="tl-note">${esc(e.significance)}</div>` : '';
    return `  <li><span class="tl-date">${esc(e.date)}</span><span class="tl-event">${esc(e.event)}${marks}</span>${note}</li>`;
  }).join('\n');
  return `<ul class="timeline">\n${li}\n</ul>`;
}

function renderMergedTimeline(events, { ids = false } = {}) {
  const li = events.map(e => {
    const tag = e.file
      ? `<a href="${e.file}" class="tl-tag">${esc(e.label)}</a>`
      : (e.label ? `<span class="tl-tag">${esc(e.label)}</span>` : '');
    return `  <li${ids ? ` id="${e.id}"` : ''} data-stream="${escAttr(e.key)}"><span class="tl-date">${esc(e.date)}</span><span class="tl-event">${esc(e.event)}</span> ${tag}</li>`;
  }).join('\n');
  return `<ul class="timeline tl-wide">\n${li}\n</ul>`;
}

function renderKeyFacts(keyFacts, ctx) {
  if (!keyFacts || !keyFacts.length) return '';
  const li = keyFacts.map(k => {
    const marks = ctx.marks(k.sourceIds);
    const conf = k.confidence && k.confidence.toLowerCase() !== 'high'
      ? ` <span class="small">(confidence: ${esc(k.confidence)})</span>` : '';
    return `  <li>${esc(k.claim)}${marks}${conf}</li>`;
  }).join('\n');
  return `<h2 id="key-facts">Key facts and figures</h2>\n<ul>\n${li}\n</ul>`;
}

function renderTOC(toc) {
  if (toc.length < 2) return '';
  const items = toc.map(t => `    <li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('\n');
  return `<div class="toc" role="navigation" aria-label="Contents">
  <div class="toctitle">Contents</div>
  <ol>
${items}
  </ol>
</div>`;
}

function renderInfobox(caption, rows, subheader) {
  const body = rows.filter(r => r && r.value).map(r =>
    `  <tr><th scope="row">${esc(r.label)}</th><td>${r.html ? r.value : esc(r.value)}</td></tr>`
  ).join('\n');
  const sub = subheader ? `\n  <tr><td class="infobox-subheader" colspan="2">${esc(subheader)}</td></tr>` : '';
  return `<table class="infobox">
  <caption class="infobox-title">${esc(caption)}</caption>${sub}
${body}
</table>`;
}

function catlinks(cats) {
  return `<div class="catlinks"><strong>Categories:</strong> ${cats.map(c => `<span class="cat-chip">${esc(c)}</span>`).join(' ')}</div>`;
}

function verifiedNote(conf) {
  const c = conf || 'high';
  return `<div class="mbox note"><span class="mbox-icon">&#10003;</span><div>The dates and factual claims in this article were cross-checked against multiple independent sources in a dedicated verification pass. Overall confidence for this topic: <strong>${esc(c)}</strong>.</div></div>`;
}

// ---------------------------------------------------------------- search index
// Entries: {k: 'page'|'section'|'event', t: heading line, s: sub line, x: snippet, u: url}.
const SEARCH = [];
const unesc = (s) => s.replace(/&ldquo;|&rdquo;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const plain = (html) => unesc(html.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const clip = (t, n = 120) => t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t;

function indexPage(file, title, html) {
  SEARCH.push({ k: 'page', t: title, s: 'Article', x: '', u: file });
  const parts = html.split(/(?=<h2 id=")/);
  for (const part of parts) {
    const m = /^<h2 id="([^"]+)">([\s\S]*?)<\/h2>([\s\S]*)$/.exec(part);
    if (!m || ['references', 'further-sources'].includes(m[1])) continue;
    const firstP = /<p>([\s\S]*?)<\/p>/.exec(m[3]);
    SEARCH.push({ k: 'section', t: title, s: plain(m[2]), x: firstP ? clip(plain(firstP[1])) : '', u: `${file}#${m[1]}` });
  }
}

function writeSearchIndex() {
  const events = MERGED.map(e => ({ k: 'event', t: e.label || 'Timeline', s: e.date, x: clip(e.event, 160), n: e.significance || '', u: `timeline.html#${e.id}` }));
  const all = SEARCH.concat(events);
  fs.writeFileSync(path.join(ROOT, 'assets/search-index.js'), `window.PP_SEARCH_INDEX=${JSON.stringify(all)};\n`);
}

// ---------------------------------------------------------------- page shell
function sidebar(currentFile) {
  const groups = NAV.map(g => {
    const items = g.items.map(it => {
      const cur = it.file === currentFile ? ' aria-current="page"' : '';
      return `      <li><a href="${it.file}"${cur}>${esc(it.label)}</a></li>`;
    }).join('\n');
    return `    <h3>${esc(g.heading)}</h3>\n    <ul>\n${items}\n    </ul>`;
  }).join('\n');
  // Open by default (desktop, no-JS); assets/nav.js closes it below the sidebar breakpoint.
  return `  <aside class="wiki-sidebar">
  <details class="nav-disclosure" open>
    <summary>Browse articles</summary>
${groups}
  </details>
  <script src="assets/nav.js"></script>
  </aside>`;
}

function page({ file, title, tagline, hatnotes = [], infobox = '', lead = '', toc = '', body = '', refs = '', biblio = '', cats = [], verified = null, scripts = '' }) {
  indexPage(file, title, lead + toc + body);
  const hat = hatnotes.map(h => `<div class="hatnote">${h}</div>`).join('\n');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — PP-Pedia</title>
<meta name="description" content="${escAttr((tagline || title))}">
<link rel="stylesheet" href="assets/style.css">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%234b2e83'/%3E%3Ctext x='16' y='22' font-size='18' text-anchor='middle' fill='white' font-family='Georgia'%3EP%3C/text%3E%3C/svg%3E">
<script>(function(){try{var t=localStorage.getItem('ppTheme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>
</head>
<body>
<header class="wiki-header">
  <a class="wiki-brand" href="index.html">
    <span class="wiki-logo">P</span>
    <span class="wiki-wordmark">PP&#8209;Pedia<small>History of the Power Platform</small></span>
  </a>
  <div class="wiki-search" role="search" hidden>
    <label class="sr-only" for="pp-search">Search PP-Pedia</label>
    <input id="pp-search" type="search" role="combobox" aria-expanded="false" aria-controls="pp-search-list" aria-autocomplete="list" aria-haspopup="listbox" placeholder="Search PP-Pedia&hellip;  ( / )" autocomplete="off" spellcheck="false">
    <ul id="pp-search-list" class="search-results" role="listbox" aria-label="Search results" hidden></ul>
  </div>
  <button class="theme-toggle" type="button" aria-label="Toggle light/dark theme" title="Toggle light/dark theme" onclick="(function(){var r=document.documentElement;var n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('ppTheme',n);}catch(e){}})();">&#9681;</button>
</header>
<div class="wiki-layout">
${sidebar(file)}
  <main class="wiki-content">
    <article class="mw-body">
      <h1 class="firstHeading">${esc(title)}</h1>
      <div class="tagline">${esc(tagline || 'From PP-Pedia, the community history of the Microsoft Power Platform')}</div>
${hat ? hat + '\n' : ''}${infobox ? infobox + '\n' : ''}${lead}
${toc}
${body}
${refs}
${biblio}
${verified ? verifiedNote(verified) : ''}
${cats.length ? catlinks(cats) : ''}
    </article>
  </main>
</div>
<footer class="wiki-footer">
  <p><strong>PP-Pedia</strong> — an independent, community-style history of the Microsoft Power Platform. Not affiliated with or endorsed by Microsoft. Product names and trademarks belong to their respective owners.</p>
  <ul>
    <li><a href="index.html">Main article</a></li>
    <li><a href="timeline.html">Timeline</a></li>
    <li><a href="about.html">About &amp; methodology</a></li>
  </ul>
${LAST_UPDATED ? `  <p class="small">Last updated ${LAST_UPDATED}.</p>\n` : ''}  <p class="small">Compiled from official documentation, contemporaneous technology press, analyst reports, community accounts, and Wayback Machine archives. Every article was adversarially fact-checked. See <a href="about.html">About</a> for method and limitations.</p>
</footer>
<script src="assets/search-index.js"></script>
<script src="assets/search.js"></script>
${scripts}
</body>
</html>`;
  fs.writeFileSync(path.join(ROOT, file), html);
  return file;
}

// ---------------------------------------------------------------- build: topic pages
function buildTopic(t) {
  const s = streams[t.idx];
  const file = fileFor(t.key);
  const title = titleFor(t.key, s.title || t.short);
  const ctx = makeCiteCtx(s.citations);
  const linker = makeLinker(file);
  const used = new Set(['references', 'further-sources', 'key-facts', 'timeline', 'see-also']);
  const toc = [];

  const lead = proseBlocks(s.summary, ctx, linker);

  const sectionsHtml = (s.narrativeSections || [])
    .map(sec => renderSection(sec.heading, sec.body, ctx, linker, toc, used)).join('\n\n');

  toc.push({ id: 'timeline', label: 'Timeline' });
  const timelineHtml = `<h2 id="timeline">Timeline</h2>\n${renderTimeline(s.timeline, ctx)}`;

  let keyFactsHtml = '';
  if (s.keyFacts && s.keyFacts.length) {
    toc.push({ id: 'key-facts', label: 'Key facts and figures' });
    keyFactsHtml = renderKeyFacts(s.keyFacts, ctx);
  }

  // See also — core products + main, minus self
  const seeAlso = TOPICS.filter(x => x.key !== t.key && ['power-apps','power-automate','power-pages','power-bi','dataverse','power-fx','conversational-ai'].includes(x.key))
    .map(x => `<li><a href="${fileFor(x.key)}">${esc(titleFor(x.key, x.short))}</a></li>`);
  seeAlso.unshift('<li><a href="index.html">History of the Microsoft Power Platform</a></li>');
  seeAlso.push('<li><a href="timeline.html">Timeline of the Microsoft Power Platform</a></li>');
  toc.push({ id: 'see-also', label: 'See also' });
  const seeAlsoHtml = `<h2 id="see-also">See also</h2>\n<ul>\n${seeAlso.join('\n')}\n</ul>`;

  const infoRows = [
    { label: 'Developer', value: 'Microsoft' },
    { label: 'Type', value: t.type },
    { label: 'Part of', value: '<a href="index.html">Microsoft Power Platform</a>', html: true },
  ];
  if (t.formerly) infoRows.push({ label: 'Formerly', value: t.formerly });
  const tl = s.timeline.slice().sort((a, b) => String(a.sortKey).localeCompare(String(b.sortKey)));
  if (tl.length) {
    infoRows.push({ label: 'Earliest milestone', value: tl[0].date });
    infoRows.push({ label: 'Latest milestone', value: tl[tl.length - 1].date });
  }
  const infobox = renderInfobox(t.short, infoRows, 'Adversarially verified');

  const body = [sectionsHtml, timelineHtml, keyFactsHtml, seeAlsoHtml].filter(Boolean).join('\n\n');

  return page({
    file, title,
    tagline: `From PP-Pedia — history of ${t.short}`,
    hatnotes: [
      `This article is part of a series on the <a href="index.html">history of the Microsoft Power Platform</a>. For the full chronology, see <a href="timeline.html">Timeline of the Microsoft Power Platform</a>.`,
    ],
    infobox,
    lead: `<div class="lead">\n${lead}\n</div>`,
    toc: renderTOC(toc),
    body,
    refs: renderReferences(ctx),
    biblio: renderBibliography(ctx, 'Further sources and reading'),
    cats: ['Microsoft Power Platform', 'History of Microsoft software', t.type],
    verified: s.overallConfidence || 'high',
  });
}

// ---------------------------------------------------------------- build: main
function buildMain() {
  const file = 'index.html';
  const linker = makeLinker(file);
  const ctx = makeCiteCtx([]); // overview has no inline citations; subpages carry them
  const used = new Set(['references', 'themes', 'products', 'latest', 'milestones', 'see-also']);
  const toc = [];

  const lead = proseBlocks(synth.overview, ctx, linker);

  // infobox from synthesis
  const infoRows = (synth.infobox || []).map(r => ({ label: r.label, value: r.value }));
  if (infoRows.length) infoRows.push(...COVERAGE_ROW);
  const infobox = renderInfobox('Microsoft Power Platform', infoRows.length ? infoRows : [
    { label: 'Developer', value: 'Microsoft' }, { label: 'Type', value: 'Low-code development platform' },
  ].concat(COVERAGE_ROW));

  // products-at-a-glance table
  toc.push({ id: 'products', label: 'The products at a glance' });
  const prodRows = ['power-apps','power-automate','power-pages','power-bi','dataverse','power-fx','conversational-ai']
    .map(k => TOPICS.find(t => t.key === k))
    .map(t => {
      const s = streams[t.idx];
      const first = s.timeline.slice().sort((a, b) => String(a.sortKey).localeCompare(String(b.sortKey)))[0];
      return `    <tr><th scope="row"><a href="${fileFor(t.key)}">${esc(t.short)}</a></th><td>${esc(t.type)}</td><td>${esc(t.formerly || '—')}</td><td class="nowrap">${esc(first ? first.date : '')}</td></tr>`;
    }).join('\n');
  const prodTable = `<h2 id="products">The products at a glance</h2>
<div class="table-scroll"><table class="wikitable">
  <caption>Pillars of the Microsoft Power Platform and their lineages</caption>
  <thead><tr><th>Product</th><th>Category</th><th>Formerly known as</th><th>Earliest root</th></tr></thead>
  <tbody>
${prodRows}
  </tbody>
</table></div>`;

  // themes
  toc.push({ id: 'themes', label: 'Recurring themes' });
  const themesHtml = `<h2 id="themes">Recurring themes</h2>\n` + (synth.themes || [])
    .map(th => `<h3>${esc(th.heading)}</h3>\n${proseBlocks(th.body, ctx, linker)}`).join('\n');

  // timeline highlights — one per year: the flagged highlight, else the first event
  toc.push({ id: 'milestones', label: 'Selected milestones' });
  const pick = new Map();
  for (const e of MERGED) {
    const y = String(e.sortKey || '').slice(0, 4);
    if (!y) continue;
    const cur = pick.get(y);
    if (!cur || (e.highlight && !cur.highlight)) pick.set(y, e);
  }
  const highlights = [...pick.values()];

  const milestones = `<h2 id="milestones">Selected milestones</h2>
<p>One landmark per year, drawn from the full <a href="timeline.html">timeline of ${MERGED.length} events</a>.</p>
${renderMergedTimeline(highlights)}
<p><a href="timeline.html">&rarr; See the complete timeline</a></p>`;

  // see also
  toc.push({ id: 'see-also', label: 'See also' });
  const seeAlsoHtml = `<h2 id="see-also">See also</h2>\n<ul>\n` +
    TOPICS.map(t => `<li><a href="${fileFor(t.key)}">${esc(titleFor(t.key, t.short))}</a></li>`).join('\n') +
    `\n<li><a href="timeline.html">Timeline of the Microsoft Power Platform</a></li>\n<li><a href="about.html">About this project and its sources</a></li>\n</ul>`;

  // latest developments — the newest events of the merged timeline
  toc.splice(1, 0, { id: 'latest', label: 'Latest developments' });
  const latest = MERGED.slice(-8).reverse();
  const latestHtml = `<h2 id="latest">Latest developments</h2>
<p>The ${latest.length} most recent entries in the <a href="timeline.html">full timeline</a>.</p>
${renderMergedTimeline(latest)}`;

  const body = [prodTable, latestHtml, themesHtml, milestones, seeAlsoHtml].join('\n\n');

  return page({
    file,
    title: titleFor('main', 'History of the Microsoft Power Platform'),
    tagline: 'From PP-Pedia, the community history of the Microsoft Power Platform',
    hatnotes: [
      `This is the overview article. Each product has its own detailed, fully-cited article &mdash; see the sidebar. For the complete chronology, see <a href="timeline.html">Timeline of the Microsoft Power Platform</a>.`,
    ],
    infobox,
    lead: `<div class="lead">\n${lead}\n</div>`,
    toc: renderTOC(toc),
    body,
    refs: '',
    biblio: '',
    cats: ['Microsoft Power Platform', 'History of Microsoft software', 'Low-code development platforms'],
    verified: 'high',
  });
}

// ---------------------------------------------------------------- build: timeline
function buildTimeline() {
  const file = 'timeline.html';
  const conf = streams[CONFERENCES_IDX];
  const ctx = makeCiteCtx(conf.citations);
  const linker = makeLinker(file);
  const used = new Set(['references', 'further-sources', 'chronology', 'announcements']);
  const toc = [];

  const lead = proseBlocks(conf.summary, ctx, linker);

  // full chronology grouped by year
  toc.push({ id: 'chronology', label: 'Full chronology' });
  const byYear = new Map();
  for (const e of MERGED) {
    const y = String(e.sortKey || '').slice(0, 4) || 'Undated';
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(e);
  }
  const years = [...byYear.keys()].sort();
  const jump = `<nav class="year-jump" aria-label="Jump to year">${years.map(y => `<a href="#year-${esc(y)}">${esc(y)}</a>`).join(' ')}</nav>`;
  const present = STREAMS.filter(st => MERGED.some(e => e.key === st.key));
  const chips = `<div class="tl-filter" id="tl-filter" role="group" aria-label="Filter events by stream" hidden>
  ${present.map(st => `<button type="button" class="tl-chip" data-stream="${escAttr(st.key)}" aria-pressed="true">${esc(st.label)}</button>`).join('\n  ')}
  <button type="button" class="tl-chip tl-chip-all" data-all>Show all</button>
  <span class="tl-count small" role="status" aria-live="polite"></span>
</div>`;
  const chronology = `<h2 id="chronology">Full chronology (${MERGED.length} events)</h2>\n${jump}\n${chips}\n` +
    years.map(y => `<h3 id="year-${y}">${esc(y)}</h3>\n${renderMergedTimeline(byYear.get(y), { ids: true })}`).join('\n');

  // announcements narrative from the conferences stream
  const secHtml = (conf.narrativeSections || [])
    .map(sec => renderSection(sec.heading, sec.body, ctx, linker, toc, used)).join('\n\n');

  const infobox = renderInfobox('Timeline', [
    { label: 'Events catalogued', value: String(MERGED.length) },
    { label: 'Span', value: `${years[0]}–${years[years.length - 1]}` },
    ...COVERAGE_ROW,
    { label: 'Part of', value: '<a href="index.html">History of the Microsoft Power Platform</a>', html: true },
  ]);

  const body = [chronology, secHtml].filter(Boolean).join('\n\n');
  return page({
    file,
    title: titleFor('timeline', 'Timeline of the Microsoft Power Platform'),
    tagline: 'From PP-Pedia — a consolidated chronology',
    hatnotes: [`This is the consolidated chronology. For narrative history, see the <a href="index.html">main article</a> and the per-product articles in the sidebar.`],
    infobox,
    lead: `<div class="lead">\n${lead}\n</div>`,
    toc: renderTOC(toc),
    body,
    refs: renderReferences(ctx),
    biblio: renderBibliography(ctx, 'Further sources'),
    cats: ['Microsoft Power Platform', 'Timelines of computing', 'History of Microsoft software'],
    verified: conf.overallConfidence || 'high',
    scripts: '<script src="assets/timeline.js"></script>',
  });
}

// ---------------------------------------------------------------- build: about
function buildAbout() {
  const file = 'about.html';
  const totalCites = streams.reduce((n, s) => n + (s.citations || []).length, 0);
  const gaps = (synth.gaps || []).map(g => `  <li>${esc(g)}</li>`).join('\n');
  const streamRows = streams.map((s, i) => {
    const t = TOPICS.find(x => x.idx === i);
    const label = t ? t.short : (i === CONFERENCES_IDX ? 'Conference announcements' : (s.title || s.stream));
    return `    <tr><td>${esc(label)}</td><td>${(s.timeline || []).length}</td><td>${(s.citations || []).length}</td><td>${esc(s.overallConfidence || 'high')}</td></tr>`;
  }).join('\n');

  const body = `
<div class="lead">
<p><strong>PP-Pedia</strong> is an independent, encyclopedia-style history of the <a href="index.html">Microsoft Power Platform</a> and its constituent products. It was compiled to fill a gap: the platform is young, has been renamed repeatedly, and its history is scattered across official blogs, defunct product sites, tech journalism, analyst reports, and community accounts. This project gathers that record into one cross-linked reference.</p>
</div>

<h2 id="method">How it was made</h2>
<p>The content was produced by a fan-out of independent research agents, one per topic, each instructed to draw from a <em>diverse</em> set of resource types rather than official documentation alone:</p>
<ul>
  <li><strong>Official</strong> — Microsoft blogs, Microsoft Learn, release-wave plans.</li>
  <li><strong>Contemporaneous press</strong> — ZDNet, TechCrunch, The Register, VentureBeat, Computerworld, CRN.</li>
  <li><strong>Analyst</strong> — Gartner Magic Quadrant (LCAP), Forrester Wave.</li>
  <li><strong>Community &amp; MVP</strong> — independent blogs and retrospectives.</li>
  <li><strong>Primary archives</strong> — Wayback Machine captures of defunct pages (e.g. adxstudio.com, early powerapps.com and flow.microsoft.com).</li>
  <li><strong>Conference records</strong> — Build, Ignite, and the Business Applications Summit.</li>
</ul>
<p>Every topic then passed through a dedicated <strong>adversarial verification</strong> stage: a second agent independently re-checked each date and claim, corrected imprecise dates, and discarded weak or unverifiable citations. A final editorial pass synthesised the cross-cutting overview and this site's structure.</p>

<div class="mbox info"><span class="mbox-icon">&#9432;</span><div>This site was assembled with AI research assistance and, despite the verification pass, may still contain errors — particularly in exact dates, which frequently differ between announcement, public preview, and general availability. Always confirm specifics against a primary source before relying on them. Corrections welcome.</div></div>

<h2 id="coverage">Coverage</h2>
<div class="table-scroll"><table class="wikitable">
  <caption>Research streams, catalogued events, and citation counts</caption>
  <thead><tr><th>Topic</th><th>Timeline events</th><th>Citations</th><th>Verified confidence</th></tr></thead>
  <tbody>
${streamRows}
  </tbody>
</table></div>
<p class="small">Total citations gathered across all articles: <strong>${totalCites}</strong>. Consolidated timeline events: <strong>${MERGED.length}</strong>.</p>

<h2 id="limitations">Known limitations &amp; areas for further research</h2>
<p>The synthesis pass flagged these gaps and open questions:</p>
<ul>
${gaps}
</ul>

<h2 id="rights">Trademarks &amp; disclaimer</h2>
<p>PP-Pedia is not affiliated with, authorised by, or endorsed by Microsoft. &ldquo;Microsoft&rdquo;, &ldquo;Power Platform&rdquo;, &ldquo;Power Apps&rdquo;, &ldquo;Power Automate&rdquo;, &ldquo;Power BI&rdquo;, &ldquo;Power Pages&rdquo;, &ldquo;Dataverse&rdquo;, &ldquo;Copilot&rdquo; and related names are trademarks of Microsoft Corporation. This is a non-commercial reference work.</p>
`;

  return page({
    file,
    title: 'About PP-Pedia: method & sources',
    tagline: 'From PP-Pedia — how this history was compiled',
    hatnotes: [],
    infobox: '',
    lead: '',
    toc: renderTOC([
      { id: 'method', label: 'How it was made' },
      { id: 'coverage', label: 'Coverage' },
      { id: 'limitations', label: 'Known limitations' },
      { id: 'rights', label: 'Trademarks & disclaimer' },
    ]),
    body,
    refs: '',
    biblio: '',
    cats: ['PP-Pedia', 'Methodology'],
    verified: null,
  });
}

// ---------------------------------------------------------------- run
const written = [];
written.push(buildMain());
written.push(buildTimeline());
written.push(buildAbout());
for (const t of TOPICS) written.push(buildTopic(t));

writeSearchIndex();
console.log(`Built ${written.length} pages:`);
for (const f of written) {
  const kb = (fs.statSync(path.join(ROOT, f)).size / 1024).toFixed(1);
  console.log(`  ${f.padEnd(24)} ${kb} KB`);
}
