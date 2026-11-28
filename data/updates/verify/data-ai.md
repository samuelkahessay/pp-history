# Fact-check: data and AI patches

Scope: `power-bi.json`, `dataverse.json`, `governance-alm.json`, `governance-alm-editor.json`, `conversational-ai.json`, `ai-copilot.json`.

Method: every `addCitations` URL was downloaded with curl (107 of 109 returned 200). The other two (VentureBeat 429, Constellation 403) were read from archive.org captures. Pages were converted to text and searched for each claimed date, stage, name and figure. Month-and-day-only pages had their year confirmed from JSON-LD `datePublished`, `article:published_time`, the URL path, or Learn `ms.date`. Where a live page had been edited after publication, the earliest archive.org capture was read. All six files pass `node data/apply-updates.mjs --check` individually, together, and in a full run of all 17 patch files.

## power-bi.json (30 citations checked)

Changes:

1. Fabric GA paragraph. Old: "Satya Nadella announced general availability in his Ignite keynote on 15 November 2023". The cited TechTarget page says only that "Microsoft revealed Fabric's general availability during Ignite ... in Seattle"; its Nadella quote is from Fabric's May 2023 introduction. New: "Microsoft announced general availability at its Ignite conference in Seattle on 15 November 2023".
2. Datamart section and timeline 2022-05-24. Removed "at Build". The datamart post (24 May 2022) never mentions Build. The announcer is now named, Arun Ulagaratchagan, as the post states.
3. Copilot preview. Old: "its preview was limited to P1 and F64 capacities and larger". Both sources say the preview was rolling out in stages, "with the goal" that P1/F64+ customers have it "by the end of March 2024". The text now says that.
4. Q&A retirement. Old: "In January 2026 Microsoft announced the retirement of Q&A". The Microsoft post syndicated on mwpro (10 Sep 2026) says "In December, we announced the retirement". MC1218421 (16 Jan 2026) is a message-center notice. The text now says "In a January 2026 message-center notice Microsoft told administrators that Q&A ... would retire by the end of December 2026". The timeline event already said "notifies administrators" and was correct.
5. FabCon. Old: "From March 2024 Microsoft ran ... FabCon, first held in Las Vegas". The 26 Mar 2024 post places the conference in Las Vegas but does not say it was the first. "first" was dropped.
6. "Its sources gave different end dates" changed to "Microsoft's pages gave different end dates", because "Its" had an ambiguous referent.
7. Summary, last sentence. Old: Microsoft "previewed" data apps "at FabCon Europe and Microsoft Ignite". At FabCon (28 Sep 2026) Microsoft only announced the preview for "the coming weeks". The Book of News lists it in preview at Ignite. The text now separates the announcement from the preview.

Confirmed and unchanged: Premium announcement (3 May 2017) and GA (12 Jun 2017); PPU (11 Nov 2020 preview, 2 Apr 2021 GA, $20/$10, P1 about $5,000); Gen2 GA (4 Oct 2021, Autoscale charges from 4 Nov 2021); the datamart retirement date conflict (1 Oct vs first week of Nov 2025); Fabric preview (23 May 2023) and GA (15 Nov 2023, 25,000 organizations / 67%); the P SKU retirement and the 1 Jan vs 1 Feb 2025 conflict; the grace period; the March 2025 date was confirmed from the 27 Mar 2025 capture, since the archived copy carries a 20 May update; prices of $14/$24 from 1 Apr 2025; F2 Copilot on 30 Apr 2025; PBIR default (25 Jan 2026); PBIP GA (MC1465770, 1 Sep 2026); FabCon Atlanta/Barcelona; 425,000 Power BI and 40,000 Fabric customers; the 1 GB per app limit; Ignite 2026 data apps for Pro (preview); semantic models in Copilot (GA); the Fabric IQ connectors for ChatGPT and Claude (preview), quoted from Book of News lines 501-506.

Not checked: `thenextweb-pbi-o365-ga-2014` is an existing citation, used for "Q&A dated back to Power BI for Office 365".

## dataverse.json (23 citations checked)

Change:

1. MCP tool-shape sentence. Old: in June 2026 the tools were reorganised into a set covering "... file transfer and custom APIs". The 8 Jun 2026 post lists the file tools but no custom-API tool. The PPCC post (23 Oct 2026) says "Invoking Custom API is now supported in Dataverse MCP Server". The sentence is now split: the June set, then "In October 2026 it added a tool for invoking Dataverse custom APIs".

Confirmed: MCP public preview on 20 May 2025 (Nirav Shah, "now in public preview"); Ignite GA on 18 Nov 2025; MC1187276 ("available in preview since May 2025", GA in all regions on 15 Dec 2025); elastic tables (3Bn records, 120M writes/hour, 6000 reads/s, 100 TB); release-plan dates; Link to Fabric GA on 16 Nov 2023 vs 25 Nov 2023; prompt columns (preview 4 Aug 2025, GA 29 Jul 2026, page shows "July 29" and the year comes from the URL and metadata); agent data platform (5 May 2026); admin skills (12 May 2026); Dataverse for Teams phases (15 Nov 2026, 15 Sep 2027, 30 Oct 2027) from the Learn page dated 23 Nov 2026; the Forward Forever conflict (15 Oct 2027).

## governance-alm.json and governance-alm-editor.json (18 citations checked, plus the existing `coe-transition-learn`)

Changes:

1. Ordering bug. The applier sorts files by name. `governance-alm-editor.json` sorts before `governance-alm.json` because "-" is less than ".", so its retime moved the CoE event to 2026-05-07 before the main patch's textEdit looked for `timeline:2026-02-01:...`. Run together, or in the full run, the two files failed with `unknown target`. I moved the `retimeTimeline` entry into `governance-alm.json`, where it runs after that patch's own textEdits, and left `governance-alm-editor.json` as `{"stream": 13, "retimeTimeline": []}`. Both orders now pass.
2. Updated the matching `corrections` reason, which said the patch format could not change the date.
3. The retime itself (to 7 May 2026) is supported. The transition page has `ms.date` 2026-05-07 and says "no longer actively maintained". The archive.org capture of 28 Mar 2026 shows the old page (ms.date 2025-07-25) with no such note, and the 9 Jun 2026 capture shows the transition page.

Confirmed: last release published 2026-02-10T05:02:55Z; repository archived on 2 Jul 2026 (the GitHub API reports `archived: true`); environment groups GA (16 May 2024); Git integration preview (11 Nov 2024) and GA (22 Apr 2025); agent inventory release plan (2 Jun 2025, 31 Mar 2026); inventory GA in the 19 Mar 2026 update; the 15-minute window and Block action; agent security preview (31 May 2026); GitHub Git preview (31 Aug 2026); Agent 365 (18 Nov 2025 Frontier early access; GA 1 May 2026 at USD 15 or in E7); unmanaged developer environment phases (15 Nov 2026, 15 Dec 2026, 15 Jan 2027); Ignite 2026 Agent 365 items (action center private preview in December, MCP and shadow-agent governance in preview, Cost Management in preview).

## conversational-ai.json (23 citations checked)

Changes:

1. Build 2025. "Microsoft's Foundry catalog" and "Foundry models" became "Azure AI Foundry". The original capture of 19 May 2025 reads "Azure AI Foundry ... more than 1,900 models". The live page was edited in Sep 2026 to say "Microsoft Foundry" and "11,000". The same original capture confirms the "private preview with a public preview coming soon" wording and the 500,000-message, US-only computer-use condition. The live page no longer carries either.
2. Harness rename (summary, section, timeline 2026-10-28). The 28 Oct 2026 post introduces "the Microsoft Copilot harness" but never says it renamed the GitHub Copilot harness. The rename is stated in the 3 Aug post's editor's note ("The GitHub Copilot harness is now the Microsoft Copilot harness"), and the date in andersjensen.org ("called the GitHub Copilot harness until 28 October 2026"). Both were added as sources wherever the rename is claimed.
3. Summary on Agent 365. Old: "a control plane for agents built in Copilot Studio, Microsoft Foundry and third-party tools, which was previewed". Constellation says "native and third party AI agents ... available through the Frontier program". New: "a control plane for Microsoft and third-party agents, which was offered in early access".
4. Citation notes for VentureBeat and Constellation now record that the live pages blocked fetching and that archive.org captures (28 May 2025 and 15 Dec 2025) were read.

Confirmed: 31 Mar 2025 GAs (autonomous agents; generative orchestration for en-US; agent flows "Generally available on March 31st"; MCP still in preview); Build 2025 MCP GA and the 230,000 organizations / 1 million agents figures; Copilot Credits rename (1 Sep 2025) and pricing ($200 per 25,000; $0.01; CCCU = $1 = 100 credits; 5-20%; no rollover); Ignite 2025 items; GPT-5 Chat GA (24 Nov 2025); computer use GA (13 May 2026); E7 at $99 and Agent 365 at $15 with GA on 1 May 2026; the Gartner quote; Build 2026 dates (2-3 Jun); the 9 Jun 2026 rebuild and its GA-to-preview correction note; the GitHub Copilot harness GA (3 Aug 2026) with usage-based billing "regardless of Microsoft 365 Copilot licensing"; the three harnesses on Learn (ms.date 13 Nov 2026); Ignite 2026 (Teper quote, harness GA, Agent Accounts preview in Dec 2026, Managed Runtime GA, local CLI "first iteration", Windows 365 for Agents).

## ai-copilot.json (15 citations checked, 1 added)

Changes:

1. Dataverse MCP preview date. This was the known conflict. ai-copilot dated the preview to 7 Jul 2025 ("in preview by July 2025", "First step ..."). The 20 May 2025 post states "now in public preview", and MC1187276 says "available in preview since May 2025". The 7 Jul post is a follow-up: it shows Claude desktop and VS Code clients and announces a private preview of a remote server and table tools "Starting end of July". I made these changes:
   - Timeline event retimed from 2025-07-07 to 2025-05-20, with the July post folded in. Sources are both posts.
   - Summary: "in public preview from May 2025".
   - Section: now opens with the 20 May announcement, and the July post is called a follow-up.
   - Key fact: preview from 20 May 2025, GA in the 18 Nov 2025 Book of News, confidence raised to high.
   - Added citation `mscopilot-dataverse-multiagent-2025`, the same URL dataverse.json uses.
   Both files now carry 2025-05-20 (preview) and 2025-11-18 (GA).
2. Power Apps MCP server. Old: "Ryan Cunningham wrote that ... agents could use app capabilities such as form completion, data exploration and visualization, or request human input". Cunningham's post names only "intelligent form filling". The Book of News lists "submitting approvals, filling out forms, retrieving records or requesting user input", and SiliconANGLE lists approvals, form submissions and record retrieval. The text is reattributed accordingly, and "data exploration and visualization" was dropped as unsupported.
3. Work IQ. Old: "Work IQ, the intelligence layer behind Microsoft 365 Copilot [ms-pp-oct-2026]". The cited update does not describe Work IQ that way. Replaced with what it does say: business apps in Work IQ let users find and update model-driven app data through conversation.

Confirmed: generative actions limited preview (23 May 2023); App Builder and Workflows (28 Oct 2025, Frontier, Lists, "same infrastructure that powers Agent Flows"); the new Power Apps (18 Nov 2025); AI Builder credits calendar (11/01/2025, 11/01/2026), tiers and no automatic conversion; MC1268500 (US preview 25 Feb 2026, GA 2 Apr 2026, "Describe a page" US-only); MC1505609 (published 2026-10-12; 8 Sep, early Oct, mid-Oct, 30 Nov 2026); MC1558033 (preview Sep 2026, GA rollout mid-Nov to mid-Dec, 100 credits = US$1, Power Apps Premium exemption); Copilot Managed Runtime GA in the Ignite Copilot and Dynamics 365 posts (17 Nov 2026).

Not checked: `wayback-aibuilder-2019` is an existing citation ("sold since 2019 as a separately priced capacity add-on").

## Cross-file consistency

These events carry the same date in every patch file, including licensing, timeline and press-coverage: Dataverse MCP preview 2025-05-20 and GA 2025-11-18; prompt columns 2025-08-04 and 2026-07-29; Agent 365 announcement 2025-11-18 and GA 2026-05-01 at $15; E7 2026-05-01 at $99; Copilot Managed Runtime GA 2026-11-17; generative orchestration GA 2025-03-31. No patch still ties the MCP preview to July 2025.

## Style

None of the six files' prose uses "currently", "now", "recently", "powerful", "seamless", "revolutionary" or "worth noting", outside quoted page titles.

## Summary

- I checked 109 citations, plus one added and one existing Learn page.
- I made 14 content fixes: 7 in power-bi, 1 in dataverse, 3 in conversational-ai and 3 in ai-copilot. One date was wrong: the Dataverse MCP preview in ai-copilot was moved from July to 20 May 2025, matching dataverse.json. Six claims went further than their source: Nadella announcing Fabric GA, datamarts "at Build", "first" FabCon, the Agent 365 "Foundry" description, the Power Apps MCP capability list, and the Work IQ description. Five stage or wording fixes: Copilot preview limits, the Q&A announcement, the FabCon preview, MCP custom APIs, and an ambiguous "Its". Two name or attribution fixes: Azure AI Foundry, and the sources for the harness rename.
- I fixed one structural bug. The editor retime ran before the governance textEdit and would have failed the full apply.
- High-risk claims confirmed from primary sources:
  - The harness rebuild and its renames.
  - Copilot Managed Runtime GA.
  - E7 at $99.
  - Agent 365 GA on 1 May 2026 at $15.
  - The Dataverse for Teams deprecation dates.
  - The Fabric IQ connectors for ChatGPT and Claude, in preview.
- Not checked: two existing citations, `thenextweb-pbi-o365-ga-2014` and `wayback-aibuilder-2019`.
