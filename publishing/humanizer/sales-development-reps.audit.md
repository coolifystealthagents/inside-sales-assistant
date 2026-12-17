# Humanizer audit: sales-development-reps

Policy: plain-language-humanizer-2026-12-08. Skill: Blader Humanizer, commit a32f24407364c74c812b43c15926d638bee1e072. Passes run: humanize, audit, final_fix.

## Before

Saved at `publishing/humanizer/sales-development-reps.before.md` (sha256 d3adf8798b4946e2119cc9ab4a0d9b64ba5904ae1df1ba9a19a8454b446a43f8). That file was the first full draft with frontmatter, long role labels in every paragraph, several sentences over 20 words, raw reference URLs, and a grade above 4.5 in the plain-language metric.

## Humanize pass

- Kept the sheet outline, all five main sections, the FAQ, and the References section.
- Cut frontmatter from the reviewed body copy (metadata lives in the structured post record) so the reviewed Markdown matches what the page renders.
- Replaced repeated "sales development representative" wording in body prose with "SDR" or "sales rep" and explained each term once at first use.
- Split dense paragraphs so each body paragraph has 2 or 3 sentences at a natural idea boundary.
- Replaced abstract phrases with plain words: "outreach blocks", "close the deal", "make the product easy to grasp", "clear job post".
- Removed staged openers and filler ("This guide will walk you through", "When it comes to"). Started each section with its point.

## Audit pass

- Checked every paragraph for the pattern list in the skill: no not-X-but-Y contrasts, no one-line closers, no forced triads, no em dashes, no bold labels, no chatbot residue, no knowledge-limit disclaimers.
- Checked the FAQ answers are direct, two to three short sentences, with no restated heading.
- Checked that all dates, city names, and listing counts stayed exact: December 8, 2026 snapshot; Detroit, MI (ZipRecruiter); Boise, ID (307 posts, Glassdoor); Columbus, OH (590 posts, Glassdoor); blocked check on December 17, 2026.
- Checked that the internal link target stayed `https://insidesalesassistant.com/services/meeting-coordination` and the label stayed "meeting coordination".
- Checked that the illustrative guidance labels stayed honest: skills list and salary-free tips are described as general guidance, not measured findings.

## Final fix pass

- Shortened two remaining long sentences in the skills and hiring sections.
- Replaced "time line" with "timeline" in the hiring process subsection.
- Added the references note that the pages blocked automated checks so the snapshot limits are clear to readers.
- Replaced the city snapshot table with a short bullet list so the template needs no raw Markdown table and the snapshot stays easy to scan on mobile.
- Re-ran the plain-language metric: 1366 words, 145 sentences, average 9.42 words, estimated grade 2.41, 0 sentences over 25 words.

## Fact preservation

All facts from the draft were preserved. Only wording and sentence order changed. No statistic, date, city, source, or link was added or invented.

## Post-audit copy alignment

- Restored the two short intro paragraphs into the structured post record and rendered them above the first section so the reviewed Markdown and the page match.
- Added the sheet's remaining secondary phrase "sales jobs" to the intro sentence and "recruitment" to the first hiring tip sentence, keeping the plain wording. No fact, date, count, source, or link changed.
- Re-ran the plain-language metric after this edit: 1371 words, 145 sentences, average 9.46 words, estimated grade 2.43, 0 sentences over 25 words. `final_sha256` was regenerated for `publishing/2026-12-17/sales-development-reps.md`.
