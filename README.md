# PP-Pedia — History of the Microsoft Power Platform

A polished, Wikipedia-style static site documenting the history of the Microsoft
Power Platform and its constituent products — from the Adxstudio Portals and
Excel-add-in roots of the late 2000s to the agent era. Current through
**28 November 2026**.

It exists because the topic is genuinely under-documented: the platform is young,
has been renamed repeatedly, and its history is scattered across official blogs,
defunct product sites, tech journalism, analyst reports, and community accounts.

Live at **https://samuelkahessay.github.io/pp-history/**.

## What's here

- **17 cross-linked pages**: a main overview article, a consolidated 384-event
  timeline, an "About / methodology" page, and 14 detailed per-topic articles
  (Power Apps, Power Automate, Power Pages, Power BI, Dataverse, Power Fx,
  Copilot Studio, brand & strategy, the AI/Copilot era, licensing, governance &
  ALM, analyst/market reception, press coverage, and community/primary sources).
- Wikipedia-style presentation: infoboxes, table of contents, hatnotes,
  numbered footnotes with backlinks, a two-column reference list, source-type
  chips, a vertical timeline component with year jumps and topic filters,
  client-side search, light/dark themes, and a responsive layout.

## How it was built

1. **Research** — a fan-out of 15 independent AI research agents (one per topic),
   each instructed to draw from a *diverse* set of resource types: official docs,
   contemporaneous tech press, analyst reports, community/MVP blogs, conference
   records, and Wayback Machine captures of defunct pages.
2. **Verification** — each topic passed through a dedicated adversarial
   fact-check agent that re-checked every date and claim and dropped weak or
   unverifiable citations.
3. **Synthesis** — an editor pass produced the overview, cross-cutting themes,
   infobox, and site structure.
4. **Render** — `data/build.mjs` deterministically renders the verified,
   structured data (`data/data.json`) into the static HTML. No LLM runs at build
   time, so styling and footnote numbering are perfectly consistent.

> Assembled with AI research assistance. Despite the verification pass it may
> still contain errors — especially exact dates, which differ between
> announcement, preview, and GA. Confirm specifics against a primary source.

5. **Update (November 2026)** — seven research agents brought every stream
   from its last covered event to 28 November 2026 as patch files in
   `data/updates/`, following `data/updates/RECIPE.md`. Three separate
   fact-check agents reloaded every new citation and corrected or dropped
   what the source did not support; their reports are in
   `data/updates/verify/`. Editorial patches (`editorial-*.json`) re-date
   events, remove cross-topic duplicates from the consolidated timeline,
   and refresh the overview.

## Rebuild

```sh
node data/apply-updates.mjs --check   # validate every patch in data/updates/
node data/apply-updates.mjs           # merge them into data/data.json (idempotent)
node data/build.mjs                   # regenerate all *.html and the search index
```

## View locally

```sh
python3 -m http.server 8787   # then open http://127.0.0.1:8787/index.html
```

## Layout

```
index.html, timeline.html, about.html, <topic>.html   # generated pages
assets/style.css                                       # hand-built Vector-style theme
assets/*.js                                            # search, mobile nav, timeline filters
data/data.json                                         # verified, structured source data
data/streams.mjs                                       # the 15 research streams (one table)
data/build.mjs                                         # the renderer
data/apply-updates.mjs                                 # patch validator and merger
data/updates/                                          # update patches, recipe, fact-check reports
data/research.json                                     # raw research run (provenance)
```

*Not affiliated with or endorsed by Microsoft. Product names are trademarks of
their respective owners.*
