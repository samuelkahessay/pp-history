# Fact-check: power-apps, power-fx, power-automate, power-pages

Checked 28 November 2026. One independent checker per file loaded the cited
pages and edited its file in place. This report comes from a field-by-field
and sentence-by-sentence diff of each file against a copy taken before the
checkers started, plus the citation notes they rewrote. The checkers' own
final reports never reached the verifier, so their per-citation fetch logs and
quoted page text are not reproduced here. A citation counts as "re-verified"
below only when its note records a re-fetch. A citation whose note was left
alone has no recorded evidence beyond the original research note.

After the edits, all four files pass `node data/apply-updates.mjs --check`.
No file has an uncited citation or a dangling `[id]`, and no event is dated
after 2026-11-28. A lint for "currently", "now", "recently" and common
marketing words found one hit. It is inside a direct Microsoft quotation
("the language definition is now stable…" in power-fx), so it stays.

`--check` reported 0 changes left to apply for every file, so the patches
appear to have been applied to `data.json` already. Whoever applied them
should confirm that `data.json` holds the corrected versions listed here.

No claim or citation was dropped from any file. Every change is a correction
or a narrowing of wording.

## power-apps.json (stream 1)

Citations in scope: 25. Notes rewritten after a re-fetch: 3.

1. **Power Apps for Windows GA date (timeline event, section sentence,
   citation `ms-powerapps-windows-ga-2022`).** The patch said April 5, 2022.
   The checker changed it to **June 21, 2022**. Evidence: the original
   powerapps.microsoft.com post in the Wayback Machine (first capture
   20220621143825) has the byline "Tristan Dehove, Senior Program Manager,
   Tuesday, June 21, 2022". The migrated microsoft.com copy shows April 5,
   2022, which is a migration error. The post itself says the preview was
   announced in April 2022, and the archived preview post is dated April 6,
   2022. The URL now points to the archive copy, `sourceType` is
   `primary-archive`, and the significance and prose say "following a public
   preview announced in April 2022".
2. **Modern controls GA, June 24, 2024 (timeline event, key fact, summary,
   section).** The patch said the controls "reached general availability" on
   that date and marked the event `highlight`. The page lists "Modern controls
   and themes (this feature set was already GA under General settings but the
   switch is more appropriate here)". So the post moved an already-GA feature
   into a new stage scheme. It did not mark the GA itself. The event and prose
   now describe the New/Preview/Experimental/Retired reorganization and quote
   the "already GA" note. The key fact says the same. The highlight was
   removed. The summary now cites the January 17, 2025 GA of six more controls
   (`ms-modern-controls-six-ga-2025`).
3. **Plan designer origin (timeline significance, section, citation note
   `ms-plan-designer-preview-2025`).** The patch said early access was
   "announced at Ignite 2024". The January 22, 2025 post says the plan
   designer "debuted at the Power Platform Community Conference (PPCC) in
   September 2024" before an Early Adopter Program. Microsoft's Build 2025
   post says plans were introduced at Ignite 2024. The patch now gives the
   PPCC origin and records the Build 2025 wording as a conflict. "App screens"
   became "user experiences" to match the page.
4. **Generative pages GA, 2025-11-05 (significance).** The patch said this was
   "the first generally available way to add AI-written code to a model-driven
   app". That superlative had no support. It was replaced with what the page
   states: production support in U.S. environments, with generation powered
   by GPT-5.
5. **Ignite 2025, 2025-11-18 (event).** "A preview … from December 10, 2025"
   became "a **planned** preview … starting December 10, 2025", because the
   post was dated before that date.
6. **Code apps GA, 2026-02-05 (significance).** "Added a third, fully
   code-first app type" was replaced with the governance facts the page gives:
   Entra ID authentication, runtime data-policy enforcement, and Conditional
   Access supplied by the managed host.
7. **Ignite 2026, 2026-11-18 (significance).** "Completed the rollout of
   Microsoft 365 Copilot to both main app types" became an attributed claim:
   "By Microsoft's account, brought Microsoft 365 Copilot to general
   availability in both canvas and model-driven apps, seven months after the
   model-driven release."
8. **2022 section lead.** "Microsoft spent 2022 tidying the model-driven
   authoring experience" became "completed several parts of the model-driven
   authoring and playback experience in 2022". The new wording is neutral and
   covers the Windows player.
9. **Correction log, custom page runtime GA.** The reason now also cites the
   archived 2021 wave 1 release plan ("Converging canvas into model-driven
   apps with the custom page": preview July 8, 2021, GA "To be announced").
   That plan gives no December 2022 date either.
10. **Citation note `ms-preview-features-ga-2024`.** Rewritten to record the
    publish date from page metadata and the "already GA" wording.

Could not check: nothing is recorded as unloadable. The 22 citations whose
notes were not rewritten have no re-fetch evidence in this report.

## power-fx.json (stream 5)

Citations in scope: 25. Notes rewritten after a re-fetch: 2.

1. **Copilot features for Power Fx (existing timeline event 2024-04-01).** The
   event was dated only "2024 (April, per Wikipedia)". The checker added a
   `retimeTimeline` entry that moves it to **April 29, 2024**, the
   `article:published_time` of Microsoft's "Introducing new Copilot features
   for Power Fx" (Warren Bryant). It removed the "(announced April 29, 2024)"
   suffix from the event text and updated the correction log to match.
2. **Summary.** "Spread to most of the platform and … moved it … toward a
   general programming language" had no support. It became "spread across
   more of the platform and gained features such as named formulas,
   user-defined functions and user-defined types".
3. **2021 pledge (Spreading section).** "Had promised to make Power Fx 'a
   singular consistent language …' within 24 months" became the source's
   wording: over the next 24 months Microsoft would "extend Power Fx as a
   singular consistent language across the breadth of Power Platform".
4. **Modern commanding GA, 2022-06-02 (significance and section).** "The first
   generally available use of Power Fx outside canvas apps" and "Model-driven
   apps came first" were unsupported firsts. They became "brought generally
   available Power Fx authoring to model-driven apps" and "In model-driven
   apps, …".
5. **Power Fx 1.0 (Language evolution section).** The summary of changes
   ("changed type and coercion rules, blank and date/time handling") was
   replaced with the page's own example: Sin of an uninitialized variable
   returns 0 instead of Blank, consistent with Excel. The sentence also keeps
   Decimal as the default numeric type.
6. **Section lead.** "Most new language features appeared first in canvas
   apps" became "many …" and now cites `ms-preview-features-ga-2024`.
7. **UDF significance (2024-01-16 and 2025-06-18).** "For the first time" was
   removed. "Set the final design of UDFs" became Microsoft's own claim: UDFs
   entered the last stage before GA, and the rename changed only the name, not
   the semantics.
8. **Low-code plug-ins.** "Showed … as an experimental preview" became
   "launched … as an experimental preview".
9. **MC1532421 retirement, 2026-10-31 (significance and section).** "Removes
   the in-studio Copilot formula generation added in 2024" overstated the
   notice. It became "Withdraws Copilot formula creation and editing and Power
   Apps Ideas formula assistance", with the published-apps caveat attributed
   to the notice. "That assistance proved short-lived" (editorializing) became
   "Microsoft later withdrew part of that assistance". An uncited sentence
   about "moving canvas authoring toward external coding agents" was replaced
   with a cited one. Microsoft's May 2026 feature update
   (`ms-feature-update-may-2026`) described a Canvas Authoring MCP Server that
   lets coding agents such as GitHub Copilot and Claude Code create controls
   and set formulas.
10. **Citation notes** `ms-preview-features-ga-2024` and
    `ms-feature-update-may-2026` were rewritten with the publish dates from
    page metadata, seen on re-fetch on 28 November 2026.

Could not check, per the notes: MC937001 (gave November 30, 2024 for Power Fx
in desktop flows GA) was seen only in search results. The patch uses the
release plan's November 12, 2024. The year of Power Fx's December debut in
desktop flows (`ms-pad-power-fx-2024`) is inferred as 2023 from the release
plan. The 23 citations whose notes were not rewritten have no re-fetch
evidence in this report.

## power-automate.json (stream 2)

Citations in scope: 29. Notes rewritten after a re-fetch: 6.

1. **Generative actions status (timeline significance, key fact, section).**
   "As of October 2026 … still preview" became "As of November 2026". The
   Learn page (last updated January 16, 2026) still says "This is a preview
   feature". The original note's "updated October 29, 2026" was wrong, and the
   note now gives the real date and the nine connectors.
2. **Agent flows GA, 2025-04-02 (event, significance, summary, section).** The
   event had folded in the cloud-flow conversion, which the GA post does not
   state. The event now says only what the post says: agents "hand structured
   tasks" to the flows. The conversion is attributed to Microsoft's
   documentation as of November 2026, as a one-way change because billing
   changes. The summary now treats the conversion as a separate documented
   fact.
3. **Computer use (summary).** "An AI successor to scripted RPA" became "going
   beyond the limits of scripted RPA". "Machines registered for desktop flows"
   became "machines already used for desktop flows". Computer use GA
   significance: "which Microsoft's documentation **recommends** in place of
   the deprecated AI recorder" became "**lists as an alternative** to".
4. **Self-healing preview, 2026-03-31 (event and section).** "Uses AI to
   locate … and continue the flow instead of failing" overstated what the
   feature does. It now says it *tries* to locate the element, and continues
   "if the repair succeeds; otherwise normal error handling resumes". It now
   says "a screenshot of the missing element and an image of its parent
   window", as the Learn page (updated November 23, 2026) describes.
5. **Flow runs +20% (key fact and section).** "At the Power Platform Community
   Conference … Microsoft reported" became "In an October 29, 2026 post
   recapping the Power Platform Community Conference, Microsoft's Bryan Goode
   wrote that flow runs were growing 20%". The post is a recap, gives no
   conference dates, and states no comparison period.
6. **Process Intelligence Studio (section).** The sentence implied the studio
   shipped. It now says the plan listed preview for September 2026 and GA for
   October 2026 as *planned*. A new sentence notes that the plan, last updated
   September 1, 2026, recorded neither stage as released. "Custom KPIs
   shipping on July 26, 2026" became "reaching general availability on July
   26, 2026".
7. **Summary, 2026 positioning.** The sentence "By 2026 it sat alongside
   Copilot Studio, which Microsoft used for agent-driven automation that
   called on Power Automate flows and machines" had no support. It became what
   the 2026 wave 1 plan says: Power Automate "deeply integrated with Copilot
   Studio", with desktop flows called directly from Copilot Studio.
   "Promising" became "listing" in the matching section sentence.
8. **Community guide (`gethynellis-agent-flows-workflows-2026`).** The date
   was narrowed from 2026-11 to 2026-11-07 (`article:published_time`). The
   recommendation to use agent flows for converted logic is now attributed to
   the author, not to Microsoft.
9. **TechCrunch, May 2024.** "Microsoft expected recorder-built automations to
   break less often" became what the article says: they "are less likely to
   break when there are small changes to the user interface". The
   foundation-models claim is attributed to Sangya Singh.
10. **Minor.** "The Journal" became "THE Journal". The `msft-m365-workflows-agent-2025`
    publisher became "Microsoft Copilot Blog", from the page title. Windows 365
    for Agents is now scoped "in Copilot Studio".

Could not check, per the notes: nothing is recorded as unloadable. Two
release-plan citations (`msft-rp-copilot-cloud-flows-2023`,
`msft-rp-2026w1-pa-overview`) were read from archive snapshots. The 23
citations whose notes were not rewritten have no re-fetch evidence in this
report.

## power-pages.json (stream 0)

Citations in scope: 25. Notes rewritten after a re-fetch: 12.

1. **Years of the 2026 blog posts.** Ten posts show only a month and day
   (April 1, February 24, May 29, November 6, March 11, September 16,
   September 22/27, November 9/19). The original notes inferred the year from
   image paths. The checker confirmed each year from the page's
   `datePublished` metadata. All dates held. Three are a day later in UTC
   (March 12, September 23, November 20), consistent with the US-dated
   byline. The patch keeps the US date.
2. **Summary.** "Web Application Firewall (May 2024), Copilot Studio agents
   …, built-in security scanning and an AI security agent (public preview in
   2025)" grouped items under the wrong dates. It now reads: WAF and built-in
   security scanning (May 2024), Copilot Studio agents on sites (preview from
   November 2024), AI security agent (public preview from May 2025).
   "Microsoft-managed certificates for custom domains" was added to the
   second-half 2026 list, and "turned to administration and governance" was
   rewritten more plainly.
3. **Agentic coding GA, 2026-05-29 (event and section).** "Multi-provider
   authentication skills" became "extending its authentication skill to
   configure more than one identity provider". The page shows `/setup-auth`
   extended, not a new skill.
4. **Security Agent, 2025-07-30 (significance).** "Continuous … checks
   without separate security tooling" became "scheduled, automated
   vulnerability checks and traffic alerts inside the design studio".
5. **Server logic preview, 2025-10-25 (significance).** "Added a server-side
   tier to a product that had relied on client-side code and the Web API" was
   replaced with an attributed quote: Microsoft said it turned sites into a
   "backend-enabled experience".
6. **Modern List GA, 2026-09-22 (significance).** "Replaced the long-standing
   list control inherited from the portals era for new sites" became
   "Replaced the classic list as the default for new sites, while existing
   classic lists were left unchanged".
7. **Pricing (key fact and appended section).** "Unchanged from launch" and
   "did not change in the years after launch" claimed continuity the page
   cannot show. They became "the same as at launch in 2022" and "matched those
   set at launch". "Prepaid Copilot Studio credits" became the page's "Copilot
   Studio pre-purchase plan of Copilot Credit Commit Units". The editorial
   tail "reflecting the agent features added to sites from 2024 onward" was
   removed.
8. **Section.** "The second half of 2026 centered on administration" became
   "Most of the releases in the second half of 2026 concerned site
   administration".

Could not check: the live VentureBeat page (`venturebeat-build-2023-power-platform`)
returned HTTP 429. It was verified from the Wayback snapshot 20250724214616.
Open item for an editor, not changed: the archived 2026 wave 1 release plan
(`ms-release-plan-power-pages-2026w1`) lists authentication governance as
preview September 2026 and GA November 2026. The November 9, 2026 blog post,
which the patch follows, calls it a public preview. The patch also gives the
server logic GA as the April 1, 2026 blog date, while the release plan says
April 6, 2026. The prose says "in a post dated April 1, 2026", which is
accurate, but a reader may want the conflict recorded. The 13 citations whose
notes were not rewritten have no re-fetch evidence in this report.

## Summary

- 104 citations in scope (power-apps 25, power-fx 25, power-automate 29,
  power-pages 25). 23 citation notes record a re-fetch on 28 November 2026.
  Per-citation fetch logs for the rest were in the checkers' reports, which
  did not reach the verifier.
- Nothing dropped. 38 numbered change groups across the four files. The material ones:
  - Power Apps for Windows GA moved from April 5 to June 21, 2022 (wrong date
    on a migrated page).
  - June 2024 modern controls "GA" reframed: the page says the feature was
    already GA. The highlight was removed.
  - Plan designer origin corrected to PPCC, September 2024.
  - Power Fx Copilot event retimed to April 29, 2024.
  - Generative actions status date corrected to November 2026.
  - Agent flows conversion separated from the GA event.
  - Process Intelligence Studio marked as planned, not released.
  - PPCC +20% flow runs reattributed to an October 29, 2026 recap post.
  - Self-healing and Copilot-retirement claims narrowed to what the pages say.
  - Several unsupported "first" and "replaced" superlatives removed.
- All four files pass `--check`. There are no uncited or dangling citations,
  no events after the cutoff, and no banned words outside quotations.
- Open items: Power Pages authentication governance (release plan says GA
  November 2026, blog says preview) and server logic GA (April 1 vs April 6,
  2026). `data.json` already appears to contain these patches, so confirm
  that it holds the corrected versions.

## Editor's note (28 November 2026)

The four per-file checkers reported to the editor directly, and those reports
supersede the "no re-fetch evidence" caveat above: Power Apps 25/25, Power Fx
25/25, Power Automate 29/29 and Power Pages 25/25 citations were reloaded
(curl or the Wayback Machine) and confirmed, with years taken from page
metadata. The corrected patches are the ones applied to data.json.
