# Fact-check: licensing, analyst-market, press-coverage, timeline, brand-strategy, community-sources

Checked 28 November 2026. I loaded every `addCitations` URL with curl, converted each page to text, and grepped it for the claimed wording, dates, names and figures. JSON-LD and meta dates settled the year on pages that print only month and day. I fell back to raw HTML or WebFetch where the body is rendered by script. All 104 URLs returned 200. I also loaded the existing citations the new text relies on: `ms-apilimits`, `ms-gartner-2025`, `mjf-directions-bio`, and `github-powerfx` through the GitHub API. After the edits, each file passes `node data/apply-updates.mjs --check`, every added citation is still cited, and the new prose contains no "currently", "now" or "recently".

## Priority claims: all confirmed on primary pages

- **Gartner LCAP rename and placement.** The report is titled *Magic Quadrant for AI-Augmented Low-Code Application Platforms* (28 September 2026; Leow, Davis, Saha, Tyagi). Microsoft's 22 October 2026 post says it was named a Leader "eight consecutive times". The OutSystems footnote gives the earlier titles (hpaPaaS 2017–2018, Enterprise LCAP 2019–2025).
- **Forrester.** *The Forrester Wave: AppGen And Low-Code Platforms, Q4 2026* is dated October 22, 2026, and the "excels in AI reliability, management, and governance and … SDLC support" quote is on the page.
- **Gartner AI Agent Management Platforms MQ.** It is called inaugural and dated October 27, 2026 (Microsoft Security Blog, November 3, 2026). CX Today's list of Leaders (Microsoft, IBM, ServiceNow) and Challengers (AWS, Salesforce) matches the patch.
- **Earnings calls.** All seven transcripts match the patch figures. Wording fixes are listed below.
- **E7 pricing.** E7 costs $99 per user per month and Agent 365 $15 standalone, both generally available May 1, 2026 (Microsoft, May 1, 2026). The Register's March 9, 2026 article carries the Gartner 13.2% figure and the "work in progress" quote.
- **"Release waves retired".** Confirmed, with a caveat that was missing; see the timeline section.
- **March 2026 leadership.** GeekWire (March 12) and The Register (March 13) report Jha's retirement, effective July 1, and four EVPs reporting to Nadella. Nadella's March 17 memo has "Ryan Roslansky, Perry Clarke, and Charles Lamanna will lead M365 apps and the Copilot platform", and UC Today reports Lamanna overseeing Power Platform and Copilot Studio.
- **Maker Con.** The October 29, 2026 recap says "the newly renamed Maker Con in Chicago November 2-4, 2027".
- **80 million.** The November 18, 2026 Ignite post says "80 million people use Power Platform every month".
- **Attendance.** The September 18, 2024 post gives "over 6,000" for PPCC 2024, the October 29, 2026 recap gives "More than 9,000 people" for PPCC 2026, and the March 18, 2026 post gives 8,000 for FabCon 2026.

## licensing.json: 19 citations checked, 12 edits

1. **Request limits (textEdit, correction, keyFact:4).** The clause "during which Premium and seeded limits apply per cloud flow rather than per user" is not on the `ms-apilimits` page (ms.date 2026-11-10). The page says: "For Power Automate cloud flows that run under user licenses, the official per-user limits replace the transition period limits in a phased rollout starting April 2027." I rewrote all three places to match.
2. **Dataverse capacity (section, key fact, citation note).** The patch called Licensing School's figures "the new defaults". The page reads "increases in the default Dataverse Database capacities … 10 GB for Power Platform, and 20 GB for Dynamics 365", which is ambiguous between increments and totals. The text now quotes it and says it is ambiguous.
3. **Licensing guide rename.** The patch said "Licensing guides from August and September 2026 renamed…", but the only source is the August 28, 2026 post. The text now says Licensing School reported the rename in the August 2026 Copilot Studio Licensing Guide.
4. **E7 CSP promotion.** The patch said it applied to "partners selling at least 300 E7 licenses". The page says it applies to purchases of at least 300 new E7 licences plus 5 capacity packs on annual commitment, which earn 5 extra packs. Reworded. I also replaced the unsupported "Agent consumption stayed outside the bundle" with "Copilot Credits … were sold separately", which the promotion's terms support.
5. **Summary.** The vague "$99-per-user" now reads $99 per user per month. "Agent consumption remained metered in Copilot Credits" is now "Copilot Credits … continued to be sold separately [ls-e7-capacity-promo-2026]".
6. **Copilot Chat.** The patch said Microsoft "extended the same metering", which overstates the post. The post says agents are "priced on a metered basis". Reworded, and the timeline significance was rewritten without "every tenant" and "Copilot Studio-style".
7. **Flow groups GA (July 30, 2026).** This is the date in an archived release-plan table, which the patch does not show was confirmed later. The event now says "according to Microsoft's release plan". The conflict with Schneider's April 21 date stays recorded.

## analyst-market.json: 14 citations checked, 18 edits

1. **Wording now matches the transcripts.** FY26 Q3 now reads "Copilot Credit consumptive offer up nearly 2X quarter over quarter", where the patch had "consumption had grown nearly twofold". FY27 Q1 now reads "actively consuming credits … grew over 75 percent over the quarter" (section, timeline and event).
2. **Unsupported "first" claims removed.** FY25 Q1 was called "First of a series … that replaced low-code maker counts", and FY26 Q3 "First earnings-call figure tied to Copilot Credits". The section's "instead of low-code maker counts" was also false: the April 2025 call reported 56M Power Platform MAU. It now says "alongside".
3. **Forrester.**
   - "Kept Microsoft … for a third consecutive low-code Wave" became "Followed the 2019 and 2021 placements", which is what the stream records.
   - "Kept Microsoft in its Leaders group in each later edition" is a universal claim with no source. It now names the 2023, 2025 and 2026 evaluations.
   - "Ranked highest on both strategy and current offering" became Microsoft's own words, "ranked top for our strength of strategy and current offering".
   - The "strongest Forrester result" superlative was removed.
4. **FY25 Q4 significance.** The claim that Microsoft repeated the 3M agent count in its Gartner post was cited only to the transcript. I added `ms-gartner-2025` after loading it ("over 3 million agents built in FY25").
5. **Agent MQ section.**
   - Removed the editorial "Microsoft's answer was adoption figures".
   - Removed the closing sentence about Copilot Studio as "one of the build surfaces", which no source supports.
   - The CX Today claim now quotes its own wording ("garnered plaudits for its deep links…").
   - Microsoft's attribution now reads "Agent 365, whose approach it said began with Entra Agent ID".
6. **Gartner append.** The unattributed "The rename tracked a wider repositioning…" became Microsoft's attributed quote ("turning a decade of low-code leadership…").

## press-coverage.json: 11 citations checked (plus `mjf-directions-bio`, which shows "Contributing Analyst"), 13 edits

1. **Summary.** It opened "From 2024 the coverage turned to security…" and then cited a 2021 report. Reworded. "Jibe" became "remark", and "$99" now reads $99 per user per month.
2. **Unsupported superlatives and framing removed or attributed.**
   - "the largest data-exposure story"
   - "mainstream security coverage"
   - "a rare platform-side vulnerability"
   - "covered as a contest with Salesforce as much as a product launch"
   - "Pricing drew the most sustained scrutiny"
   - "Set the press framing … rather than cost reduction"
   - The closing claim that the press covered Power Platform "as one part of Microsoft's agent stack"
3. **CX Today.** "Listing Copilot Studio among the platforms whose agents it governed" is not what the article says. It now quotes the article's "deep links" sentence, and the citation note says the same.
4. **Checked and left as they are.** UpGuard: 47 entities and 38M records (page lede), "by design" on June 29, 2021, and the Portal Checker. Zenity 2024: the "all of the defaults are insecure" quote. CVE-2024-38206: CVSS 8.5, Evan Grant, IMDS/Cosmos DB, advisory of August 6, 2024. AppOmni: 1.1M NHS records. CoPhish: October 25, 2025. Business Insider: October 21, 2024.

## timeline.json: 26 citations checked, 24 edits

1. **Ignite 2023 location (factual error).** The Thurrott source says 2024 was Chicago "for the second time in a row". Ignite 2023 was in Seattle (Petri: "Microsoft's Ignite 2023 conference will be held in Seattle on November 14-17"). I removed "for the second year running" from the section and changed the key fact from "Chicago in 2023 and 2024" to "Chicago in 2024". The Thurrott citation note now records the error.
2. **Release waves (summary, keyFact:16 edit and correction, section, key fact).** The August 25, 2026 post retires the twice-yearly release-wave model *for publishing roadmap information*. It also says "It doesn't change how our products are built, released, or deployed. Products with established release schedules will continue to follow those schedules." Every mention now says roadmap publishing and includes that caveat. Separately, the summary's "stopped holding" launch events became "said it was moving beyond", the March 2026 wording.
3. **PPCC 2026 (section, event, note).** The patch put Copilot Cowork apps into public preview. The recap says "create apps in Copilot Cowork and in Copilot Studio, where apps are now in public preview", so only Copilot Studio is stated to be in preview. Fixed.
4. **Dropped key fact.** The "five days" fact guessed at a cause ("likely reflects workshop days") and no source gives one.
5. **Unsupported "largest", "first" and "clearest" removed.**
   - PPCC as "the platform's largest dedicated event after MBAS" (section and 2024 significance)
   - "The first Build at which … framed around agents"
   - "The clearest statement from Microsoft…"
   - "Ignite's first year in San Francisco"
   - "Power Platform news was limited to Copilot Studio items", which now says what the live blog covered
6. **PPCC 2025 keynote.** The "low code as we know it is dead" line comes from an MVP recap, so it is now attributed to one. The Copilot Managed Runtime description now uses TechRepublic's wording. "All held at the MGM Grand" became "both", since that fact cites only two years. Ignite 2026 growth figures now say "over the previous year".
7. **Citation metadata.** The `ms-365-ppcc-2026` publisher became Microsoft Copilot Blog, the name on the page.

## brand-strategy.json: 19 citations checked, 17 edits

1. **Jha retirement.** "After the retirement of Rajesh Jha" was wrong: the retirement was announced in March, and the transition was July 1. It now reads "when Rajesh Jha announced his retirement".
2. **Unsupported reporting line.** "Lamanna, previously under Scott Guthrie" in March 2026 has no source. It now reads "Made Lamanna a direct report to Nadella as an EVP". The 2024 event's "under Guthrie's Cloud and AI group" now reads "a reorganization announced in a memo by Cloud and AI chief Scott Guthrie" (The Verge).
3. **Cunningham's title.** "Title by 2025" rested on a byline. Microsoft blog bylines are live author profiles: Lamanna's May 2024 post shows his 2026 EVP title. The text now dates the title to 2026, and "day-to-day product leadership" was removed.
4. **Same fixes as in timeline.json.** The release-wave caveat (summary, section, event, significance) and the Cowork public-preview wording (section and note).
5. **Clean-up.**
   - "The clearest restatement of strategy" was removed.
   - The "low-code is dead" quote is now attributed to the MVP quoted on Microsoft's MVP blog, and a comma splice was fixed.
   - "Rather than as a separate low-code silo" was removed.
   - "Most explicit reframing" became the MVP's own reading ("evolving, not dying").
   - The UC Today-based significance is now attributed.
   - The publisher was fixed.

## community-sources.json: 15 citations checked (plus `github-powerfx`), 9 edits

1. **CoE Starter Kit.** "Stopped receiving feature investment" became Learn's wording: "no longer actively maintained", with core capabilities part of the admin center.
2. **SAMexpert.** "A January 14 explanation said the change was not a blanket end of sale" put SAMexpert's conclusion in Microsoft's mouth. It is now attributed to SAMexpert.
3. **Overstatements removed.**
   - "Set the terms of community debate"
   - "MVPs largely read it…", now "MVPs quoted by Microsoft"
   - "weeks of MVP commentary"
   - "the community's main debate of the agent era"
   - "marked PPCC as the platform's largest community gathering"
4. **Publisher.** `ms-365-ppcc-2026-cs` now reads Microsoft Copilot Blog.
5. **Checked and left as they are.**
   - The Wayback page titles and markup: Lithium on July 3, Copilot Studio-only on July 11, and the full forum set with Power Pages markers on July 23.
   - GitHub API: coe-starter-kit archived, 948 stars; Power Platform ToolBox created 2025-10-14, GPL-3.0; Power-Fx last commit 2026-11-03, MIT.
   - The Tech Community thread: Microsoft's January 9 reply that "there's a blog scheduled", confirmed through WebFetch because the curl copy hid the reply, and the January 26 three-month extension.

## Cross-file consistency

Within my six files, the dates for PPCC 2024, 2025 and 2026, Ignite 2024, 2025 and 2026, Build 2025 and 2026, the E7 and Agent 365 GA, the Agent MQ, the release-wave retirement and Maker Con are now identical. They also agree with `conversational-ai.json` (Build 2026 June 2–3, Ignite 2025 November 18, Ignite 2026 November 17, Copilot Credits September 1, 2025, Agent 365 GA May 1, 2026) and with `governance-alm.json` (CoE repository archived July 2, 2026). I found no date conflicts. Two notes for whoever owns those files:

- `governance-alm.json` gives the GitHub Git-provider public preview as August 3 (release plan, in prose) and August 31, 2026 (timeline and key fact) in the same file.
- timeline.json says Ignite 2025 introduced inventory and usage reporting. governance-alm.json dates Power Platform inventory GA to March 19, 2026. These are compatible (introduction versus GA), but a reader could take them as a conflict.

## Could not check

Nothing remained unverified. Two pages load their body text with script: Engadget's Build 2025 page (I checked the dates against its meta description, "Seattle and run from May 19 to May 22") and the Tech Community per-app thread (checked through WebFetch). The flow-groups GA date is the release plan's date, which I could not confirm as an actual ship date. It is labelled that way, and the conflicting date is recorded.

## Summary

I checked all 104 added citations, plus 4 existing ones and one outside source (Petri). Every headline claim is backed by its primary page: the Gartner rename and Microsoft's eighth Leader placement, the Forrester Q4 2026 Wave, the Agent Management MQ, the earnings-call figures, E7 at $99, the Jha retirement and Lamanna's move, Maker Con, 80 million monthly users, and the attendance numbers.

I made 93 edits across the six files. The substantive corrections:

- the Ignite 2023 location (Seattle, not Chicago)
- the scope of the release-wave retirement (roadmap publishing only, with release schedules unchanged)
- Copilot Cowork, which no source puts in public preview
- an unsupported clause about the request-limit transition period
- the ambiguous Dataverse capacity figures
- the timing of the Jha retirement
- an unsupported Guthrie reporting line
- the date of Cunningham's title
- a licensing-guide claim backed by one guide but written about two

I also brought earnings-call phrasing in line with the transcripts and removed or attributed about 25 superlatives and editorial framings. I dropped one key fact and no citations. All six files pass `--check`.
