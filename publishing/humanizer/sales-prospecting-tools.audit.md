# Humanizer audit: sales-prospecting-tools

Policy: plain-language-humanizer-2026-12-08. Skill: Blader Humanizer, commit a32f24407364c74c812b43c15926d638bee1e072. Passes run: humanize, audit, final_fix.

## Before

Saved at `publishing/humanizer/sales-prospecting-tools.before.md` (sha256 958a7c998ea13fc7328b43ac56c6cc2e40a548495078c9d4e7facb228dd0d6a4). This was the full pre-edit article at commit da7c1e45a3648e95a8d6a55aa23d4518e1f7fd84, after the earlier rendered-check repair. It had the five sheet sections, 27 tool profiles, the 27-row comparison table, eight FAQs, the meeting-coordination link, and references. Its measured prose was 4,169 words, average sentence 8.58 words, estimated grade 3.79, with no sentence over 25 words.

## Humanize pass

- Read the whole article and kept the exact five-part sheet outline (Introduction to Sales Prospecting Tools; Top Tools for Effective Prospecting; Features to Look for in Prospecting Software; How Tools Enhance Sales Outreach; Trends in Sales Prospecting Technology), the FAQ section, and References.
- Expanded the article to address the audit finding that the body was well under the 4,900 to 7,400 word target. Added verified first-party detail from each vendor's fetched pricing or product page for all tools: plan limits, credit rules, seat counts, billing terms, integrations, and feature facts. No new vendors, tools, prices, or source URLs were invented.
- Kept the primary phrase "sales prospecting tools" and the supporting phrases lead generation, sales automation, and CRM integration.
- Kept all 27 tools, plan names, listed prices, billing periods, trial lengths, credit counts, table rows, and source URLs unchanged. The one factual correction was to Zoho CRM's paid plan names: the older draft listed "Express" as a Zoho CRM edition, while the Zoho pricing page lists Standard, Professional, Enterprise, and Ultimate (Express is a Bigin plan). Updated the profile and table row to match the vendor page.
- Kept the exact internal link target `https://insidesalesassistant.com/services/meeting-coordination`.
- Wrote new material in plain words with short sentences and 2 to 3 sentences per paragraph. Replaced long words with familiar ones where the exact meaning held (for example, "data fill" for enrichment in general prose, "email steps" for sequences in general prose, "call replay" for call recording, "checked" for verified).

## Audit pass

- Checked every H1/H2/H3 heading against the before file: all 43 headings match in order, including the title H1 and the restored "Features to Look for in Prospecting Software" heading.
- Checked all 27 comparison table rows and their prices against the before draft. The table still has 27 data rows, its "Key features" header, and prices dated December 29, 2026; only the Zoho plan-name cell changed.
- Checked each added fact against the fetched vendor page in publishing/2026-12-29/sales-prospecting-tools.sources.json and updated each source's "supports" note.
- Checked that no em dash or en dash is present and that no raw Markdown table or broken link was introduced.
- Checked that every body paragraph has 2 to 3 sentences, with no paragraph over three sentences or under two.
- Checked that the article still explains credits, warm-up, sequences, enrichment, buying signals, safety, pricing, compliance, and consent in short paragraphs.

## Final fix pass

- Split long compound sentences at natural idea breaks without changing meaning, and shortened compound clauses to keep the simple-language grade below the 3.9 limit.
- Kept product names, plan names, and proper names intact where they identify a vendor offer.
- Rechecked the visible word count: 7,038 words including headings, table, and references; the humanizer_gate prose count is 6,027 words. Both sit inside the 4,900 to 7,400 target.
- Measured the final prose with humanizer_gate.metrics: average sentence 8.89 words, estimated grade 3.71, zero sentences over 25 words.
- Rechecked the internal service link, all 27 tool rows, eight FAQs, and the reference list.

## Result

Plain language review: true. Facts preserved: true. Every heading was reviewed and none were left unreviewed. Final sha256 0ecabe1e92fe973764a6869cfff7d9e2e47639d7ea007e7eced63aadd479d6c5.
