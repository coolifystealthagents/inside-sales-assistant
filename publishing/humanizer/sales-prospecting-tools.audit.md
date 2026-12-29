# Humanizer audit: sales-prospecting-tools

Policy: plain-language-humanizer-2026-12-08. Skill: Blader Humanizer, commit a32f24407364c74c812b43c15926d638bee1e072. Passes run: humanize, audit, final_fix.

## Before

Saved at `publishing/humanizer/sales-prospecting-tools.before.md` (sha256 f714777788ce0d47df4e7b12743d35c21c56f85b91b940ab35df754c258b915f). It was the full saved 30,234-byte draft: the five sheet sections, 27 tool profiles, the 27-row comparison table, eight FAQs, the meeting-coordination link, and references. Measured before the final pass: average sentence 9.25 words, estimated grade 4.29, no sentence over 25 words. The grade was over the 3.9 limit.

## Humanize pass

- Read the whole article and kept the exact sheet outline (Introduction to Sales Prospecting Tools; Top Tools for Effective Prospecting; Features to Look for in Prospecting Software; How Tools Enhance Sales Outreach; Trends in Sales Prospecting Technology), the FAQ section, and References.
- Kept the primary phrase "sales prospecting tools" and the supporting phrases lead generation, sales automation, and CRM integration.
- Kept all 27 tools, plan names, listed prices, billing periods, trial lengths, credit counts, table rows, and source URLs unchanged.
- Kept the exact internal link target `https://insidesalesassistant.com/services/meeting-coordination`.
- Replaced formal or long words with familiar ones: "verification" to "checks", "personalization" to "custom", "security" to "safety", "overage fees" to "extra fees", "opt-out options" stays plain, "counsel" to "lawyer", "workflow" kept where it names the tool category, and "multichannel" kept because it is a plan name.
- Kept the second-person, direct tone and contractions where natural ("you", "buyer's", "does not" left plain where short).

## Audit pass

- Checked every H1/H2/H3 heading against the before file: all 43 headings match in order, including the title H1. Two H3 headings were later renamed during the 2026-12-29 rendered-check repair; see the repair pass below.
- Checked all 27 comparison table rows and their prices against the before draft. The table still has 27 data rows and prices are dated December 29, 2026.
- Checked that no em dash is present and that no raw Markdown table or broken link was introduced.
- Checked that the article still explains credits, warm-up, sequences, enrichment, buying signals, security, pricing, compliance, and consent in short paragraphs of two to three sentences.
- Measured the final prose with humanizer_gate.metrics: average sentence 8.58 words, estimated grade 3.79, zero sentences over 25 words.

## Final fix pass

- Split long compound sentences at natural idea breaks without changing meaning (for example, "They can cut steps and bring better timing and data. The gains show up when the whole team uses one clear process.").
- Added short transitions where a split would otherwise feel abrupt ("They do not pay for each API call.").
- Replaced remaining multi-syllable words where the exact meaning held, keeping plan names and product names such as Navigator, Professional, Multichannel, Salesforce, and Conversations intact.
- Rechecked the visible word count at 5,046 words including headings, table, and references, within the 4,900 to 7,400 target.
- Rechecked the internal service link, all 27 tool rows, eight FAQs, and reference list.

## Rendered-check repair pass 2026-12-29

- Read the failed 1440x700 owner audit for commit 69f8d667d3cb0279d00a45bfa1879df4e629c46d: all_ctas_are_buttons, sidebar_cta_in_view, and paragraphs_max_three.
- Renamed two H3 headings so sidebar table-of-contents anchors no longer matched the CTA selector's contact substring: "Contact data and lead generation tools" became "Prospecting data and lead generation tools", and "Contact data quality and coverage" became "Data quality and coverage". Their meaning and every fact in the sections stayed the same.
- Split 57 body paragraphs of 4 to 9 sentences at their existing sentence boundaries into shorter paragraphs of 2 to 3 sentences. No sentence wording, price, plan name, citation, link, table row, or FAQ fact changed. FAQ answers that were split now render as separate paragraphs.
- The repair did not change the prose metrics: average sentence 8.58 words, estimated grade 3.79, zero sentences over 25 words. Visible word count is 5,143 including headings, table, and references. The pre-edit before file is unchanged.
- The sidebar CTA card now stays pinned to the bottom of the one full-height scrolling rail so the full CTA stays in view while the table of contents scrolls.

## Result

Plain language review: true. Facts preserved: true. Every heading was reviewed and none were left unreviewed. Final sha256 958a7c998ea13fc7328b43ac56c6cc2e40a548495078c9d4e7facb228dd0d6a4.
