// Validates update patches and merges them into data/data.json.
//
//   node data/apply-updates.mjs --check data/updates/power-apps.json   # validate only
//   node data/apply-updates.mjs                                          # validate + apply every data/updates/*.json
//
// The patch format is documented in data/updates/RECIPE.md. Applying is
// idempotent: items already present in data.json are skipped, so rerunning
// the whole folder converges on the same file.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { STREAMS, SOURCE_TYPES } from './streams.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data/data.json');
const UPDATES = path.join(ROOT, 'data/updates');
const TODAY = new Date().toISOString().slice(0, 10);
const MARKER = /\[([A-Za-z0-9][A-Za-z0-9._-]*)\]/g;

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
let files = args.filter((a) => !a.startsWith('--'));
// Editorial patches (editorial-*.json) correct the research patches, so they run last.
const isEditorial = (f) => path.basename(f).startsWith('editorial-');
if (!files.length) files = fs.readdirSync(UPDATES).filter((f) => f.endsWith('.json')).map((f) => path.join(UPDATES, f));
files.sort((a, b) => (isEditorial(a) - isEditorial(b)) || a.localeCompare(b));

const data = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const errors = [];
const log = [];

const markersIn = (text) => [...String(text || '').matchAll(MARKER)].map((m) => m[1]);
const count = (hay, needle) => (needle ? hay.split(needle).length - 1 : 0);

function textTargets(s) {
  // name -> {get, set} for every editable prose field of a stream
  const t = { summary: { get: () => s.summary, set: (v) => { s.summary = v; } } };
  (s.narrativeSections || []).forEach((sec) => {
    t[`section:${sec.heading}`] = { get: () => sec.body, set: (v) => { sec.body = v; } };
  });
  (s.timeline || []).forEach((e) => {
    t[`timeline:${e.sortKey}:${e.event.slice(0, 40)}`] = { get: () => e.event, set: (v) => { e.event = v; } };
    t[`significance:${e.sortKey}:${e.event.slice(0, 40)}`] = { get: () => e.significance || '', set: (v) => { e.significance = v; } };
  });
  (s.keyFacts || []).forEach((k, i) => {
    t[`keyFact:${i}`] = { get: () => k.claim, set: (v) => { k.claim = v; } };
  });
  return t;
}

function synthTargets(syn) {
  const t = { overview: { get: () => syn.overview, set: (v) => { syn.overview = v; } } };
  (syn.themes || []).forEach((th) => {
    t[`theme:${th.heading}`] = { get: () => th.body, set: (v) => { th.body = v; } };
  });
  return t;
}

function applyTextEdits(where, edits, targets, err) {
  for (const e of edits || []) {
    const t = targets[e.target];
    if (!t) {
      // A retimed event changes its target key; an edit already present elsewhere was applied before.
      if (e.replace && Object.values(targets).some((x) => (x.get() || '').includes(e.replace))) continue;
      err(`textEdits: unknown target "${e.target}"`); continue;
    }
    const body = t.get();
    if (e.replace && body.includes(e.replace)) continue; // already applied (the replacement may contain the find text)
    const n = count(body, e.find);
    if (n === 1) { t.set(body.replace(e.find, () => e.replace)); log.push(`${where}: edited ${e.target}`); }
    else err(`textEdits: "${String(e.find).slice(0, 60)}…" occurs ${n} times in ${e.target} (need exactly 1)`);
  }
}

function checkCitation(c, err) {
  for (const k of ['id', 'title', 'url', 'publisher', 'date', 'sourceType', 'note']) if (!c[k]) err(`citation ${c.id || '?'}: missing ${k}`);
  if (c.url && !/^https?:\/\//.test(c.url)) err(`citation ${c.id}: url must be http(s)`);
  if (c.sourceType && !SOURCE_TYPES.includes(c.sourceType)) err(`citation ${c.id}: sourceType must be one of ${SOURCE_TYPES.join(', ')}`);
  if (c.date && !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(c.date)) err(`citation ${c.id}: date must be YYYY, YYYY-MM or YYYY-MM-DD`);
  else if (c.date > TODAY) err(`citation ${c.id}: date ${c.date} is in the future`);
}

function checkEvent(e, err) {
  for (const k of ['sortKey', 'date', 'event', 'significance']) if (!e[k]) err(`timeline event: missing ${k} (${(e.event || '').slice(0, 40)})`);
  if (e.sortKey && !/^\d{4}-\d{2}-\d{2}$/.test(e.sortKey)) err(`timeline event: sortKey "${e.sortKey}" must be YYYY-MM-DD`);
  if (e.sortKey && e.sortKey > TODAY) err(`timeline event: sortKey ${e.sortKey} is in the future`);
  if (!Array.isArray(e.sourceIds) || !e.sourceIds.length) err(`timeline event ${e.sortKey}: needs at least one sourceId`);
}

function applyStreamPatch(p, file) {
  const err = (m) => errors.push(`${path.basename(file)}: ${m}`);
  const meta = STREAMS[p.stream];
  if (!meta) return err(`stream must be an index 0–${STREAMS.length - 1}`);
  const s = data.streams[p.stream];
  const where = `${meta.key}`;

  // citations first: everything else may cite them
  const existing = new Map(s.citations.map((c) => [c.id, c]));
  const allIds = new Set(data.streams.flatMap((x) => x.citations.map((c) => c.id)));
  for (const c of p.addCitations || []) {
    checkCitation(c, err);
    const prior = existing.get(c.id);
    if (prior) { if (prior.url !== c.url) err(`citation id "${c.id}" already exists with a different url`); continue; }
    if (allIds.has(c.id)) { /* same id on another page is fine: citations are per page */ }
    s.citations.push(c); existing.set(c.id, c); log.push(`${where}: +citation ${c.id}`);
  }
  const known = (id) => existing.has(id);
  const needKnown = (ids, ctxLabel) => { for (const id of ids) if (!known(id)) err(`${ctxLabel}: unknown citation id "${id}"`); };

  if (p.title) {
    const o = data.synthesis.siteOutline.find((x) => x.pageKey === meta.key);
    if (!o) err(`no siteOutline entry for ${meta.key}`);
    else if (o.title !== p.title) { o.title = p.title; log.push(`${where}: title → ${p.title}`); }
  }

  const targets = textTargets(s);
  for (const e of p.textEdits || []) needKnown(markersIn(e.replace).filter((id) => !markersIn(e.find).includes(id)), `textEdit ${e.target}`);
  applyTextEdits(where, p.textEdits, targets, err);

  for (const a of p.appendToSections || []) {
    const sec = s.narrativeSections.find((x) => x.heading === a.heading);
    if (!sec) { err(`appendToSections: no section "${a.heading}"`); continue; }
    needKnown(markersIn(a.body), `appendToSections ${a.heading}`);
    if (!sec.body.includes(a.body.trim())) { sec.body = `${sec.body.trimEnd()}\n\n${a.body.trim()}`; log.push(`${where}: appended to "${a.heading}"`); }
  }

  for (const a of p.addSections || []) {
    if (!a.heading || !a.body) { err('addSections: heading and body required'); continue; }
    needKnown(markersIn(a.body), `addSections ${a.heading}`);
    if (!markersIn(a.body).length) err(`addSections ${a.heading}: body cites nothing`);
    if (s.narrativeSections.some((x) => x.heading === a.heading)) continue;
    let at = s.narrativeSections.length;
    if (a.after) {
      const i = s.narrativeSections.findIndex((x) => x.heading === a.after);
      if (i < 0) { err(`addSections: "after" heading "${a.after}" not found`); continue; }
      at = i + 1;
    }
    s.narrativeSections.splice(at, 0, { heading: a.heading, body: a.body });
    log.push(`${where}: +section "${a.heading}"`);
  }

  for (const r of p.retimeTimeline || []) {
    const match = (key) => s.timeline.find((x) => x.sortKey === key && x.event.startsWith(r.eventStartsWith));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.newSortKey || '') || !r.newDate) { err('retimeTimeline: newSortKey (YYYY-MM-DD) and newDate required'); continue; }
    const e = match(r.sortKey);
    if (e) { e.sortKey = r.newSortKey; e.date = r.newDate; log.push(`${where}: retimed event → ${r.newSortKey}`); }
    else if (!match(r.newSortKey)) err(`retimeTimeline: no event at ${r.sortKey} starting "${r.eventStartsWith}"`);
  }

  for (const e of p.addTimeline || []) {
    checkEvent(e, err);
    needKnown(e.sourceIds || [], `timeline ${e.sortKey}`);
    if (s.timeline.some((x) => x.sortKey === e.sortKey && x.event === e.event)) continue;
    s.timeline.push(e); log.push(`${where}: +event ${e.sortKey}`);
  }
  s.timeline.sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  // Keep an event on its topic page but out of the consolidated timeline,
  // where another stream already records the same fact.
  for (const h of p.hideFromConsolidated || []) {
    const e = s.timeline.find((x) => x.sortKey === h.sortKey && x.event.startsWith(h.eventStartsWith));
    if (!e) { err(`hideFromConsolidated: no event at ${h.sortKey} starting "${h.eventStartsWith}"`); continue; }
    if (e.consolidated !== false) { e.consolidated = false; log.push(`${where}: hid ${h.sortKey} from the consolidated timeline`); }
  }

  for (const k of p.addKeyFacts || []) {
    if (!k.claim || !k.confidence) err('addKeyFacts: claim and confidence required');
    needKnown(k.sourceIds || [], 'keyFact');
    if (!(k.sourceIds || []).length) err(`keyFact "${String(k.claim).slice(0, 40)}": needs sourceIds`);
    if (s.keyFacts.some((x) => x.claim === k.claim)) continue;
    s.keyFacts.push(k); log.push(`${where}: +keyFact`);
  }

  for (const c of p.corrections || []) {
    if (!c.field || !c.reason) err('corrections: field and reason required');
    s.corrections = s.corrections || [];
    if (!s.corrections.some((x) => x.field === c.field && x.corrected === c.corrected)) s.corrections.push(c);
  }

  // every added citation must be cited somewhere on the page
  const cited = new Set([
    ...markersIn(s.summary), ...s.narrativeSections.flatMap((x) => markersIn(x.body)),
    ...s.timeline.flatMap((x) => x.sourceIds || []), ...s.keyFacts.flatMap((x) => x.sourceIds || []),
  ]);
  for (const c of p.addCitations || []) if (!cited.has(c.id)) err(`citation "${c.id}" is added but never cited`);
}

function applySynthesisPatch(p, file) {
  const err = (m) => errors.push(`${path.basename(file)}: ${m}`);
  const syn = data.synthesis;
  applyTextEdits('synthesis', p.textEdits, synthTargets(syn), err);
  for (const a of p.addThemes || []) {
    if (syn.themes.some((x) => x.heading === a.heading)) continue;
    syn.themes.push({ heading: a.heading, body: a.body }); log.push(`synthesis: +theme "${a.heading}"`);
  }
  for (const r of p.setInfobox || []) {
    const row = syn.infobox.find((x) => x.label === r.label);
    if (row) row.value = r.value; else syn.infobox.push(r);
  }
  if (p.setGaps) syn.gaps = p.setGaps;
  for (const [key, title] of Object.entries(p.titles || {})) {
    const o = syn.siteOutline.find((x) => x.pageKey === key);
    if (!o) err(`titles: no page "${key}"`); else o.title = title;
  }
  if (p.asOf) data.asOf = p.asOf;
}

for (const file of files) {
  let p;
  try { p = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { errors.push(`${path.basename(file)}: invalid JSON (${e.message})`); continue; }
  if (p.stream === 'synthesis') applySynthesisPatch(p, file); else applyStreamPatch(p, file);
}

delete data.mergedTimeline; // derived; build.mjs recomputes it from the streams

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
if (checkOnly) {
  console.log(`✓ ${files.length} patch file(s) valid (${log.length} change(s) would apply)`);
} else {
  fs.writeFileSync(DATA, `${JSON.stringify(data, null, 1)}\n`);
  console.log(`✓ applied ${files.length} patch file(s): ${log.length} change(s)`);
  for (const l of log) console.log(`  ${l}`);
}
