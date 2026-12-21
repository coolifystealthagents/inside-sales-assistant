# Humanizer audit: manager-inside-sales

Policy: plain-language-humanizer-2026-12-08. Skill: Blader Humanizer, commit a32f24407364c74c812b43c15926d638bee1e072. Passes run: humanize, audit, final_fix.

## Before

Saved at `publishing/humanizer/manager-inside-sales.before.md` (sha256 6719f60237d125d66fa7ff6c3ee460f6fbf34852361c1d73fed6f05ced999106). It was the first full draft: plain paragraphs of 2-3 sentences, the five sheet sections, job data for Phoenix and Cincinnati, FAQ, and reference URLs. The draft measured above grade 3.9 and had one run-on reference line.

## Humanize pass

- Kept the sheet outline and all five sections, the FAQ, and the References section.
- Kept the exact keyword phrase "manager inside sales" in the opening and H1, and used "inside sales manager" naturally in the body and FAQ.
- Split dense or list-like sentences at natural idea boundaries and kept 2-3 short sentences per body paragraph.
- Replaced formal or inflated wording with everyday words ("checks" instead of "watches", "field" instead of "industry", "open roles" instead of "openings", "weigh" instead of "compare").
- Explained niche terms at first use: pipeline, closer, CRM, scorecard.
- Preserved the internal service link label and target `https://insidesalesassistant.com/services/meeting-coordination`.

## Audit pass

- Read the full article for Blader Humanizer tells: no not-X-but-Y contrasts, no one-line closers, no forced triads, no em dashes, no bold labels, no chatbot residue, no invented experience or quotes.
- Checked every factual claim against the cited source: BLS Occupational Outlook Handbook (4 percent growth 2025-2035, about 47,300 openings a year, bachelor's degree typical with some high school diploma jobs); BLS OEWS May 2025 metro figures for Phoenix-Mesa-Chandler (11,210 jobs; $148,320 median; $76,480 low 10 percent; $263,490 high 10 percent) and Cincinnati (5,180 jobs; $138,790 median; $77,210 low 10 percent; $267,180 high 10 percent); SalesJobs.com Cincinnati page checked 2026-12-21 (four inside sales manager jobs: Mercury Hampton $100K-$120K, School Outfitters $86K-$118K, Paychex $90K-$120K, Torque Incorporated Milford OH $80K); MigrateMate saved search from 2026-12-08 and blocked live check on 2026-12-21.
- Checked the limitations stay honest: the BLS bucket covers all sales managers, not only inside sales; job posts are a one-day snapshot; no count is cited for the blocked MigrateMate page; leadership habits are general guidance, not measured findings.
- Checked every date, city, pay number, employer name, source URL, and link target stayed exact.

## Final fix pass

- Split three long sentences into shorter ones so no sentence runs past 25 words.
- Replaced remaining multi-syllable wording with simpler words and trimmed repeated "also" and "manager" where a pronoun kept the meaning clear.
- Added terminal periods to the five reference bullets so the list reads as complete lines.
- Kept every fact, source, link target, heading order, and the FAQ answer meaning unchanged.
- Re-ran the plain-language metric on the final file: 1385 words, 153 sentences, average 9.05 words, estimated grade 3.58, 0 sentences over 25 words.
- Synced the structured post record in `lib/december21-blog.ts` to this reviewed Markdown so the rendered article and Humanizer evidence match.

## Fact preservation

All facts from the before draft were preserved. Wording and sentence order changed, and no statistic, date, city, source, employer, pay range, or link was invented or dropped.
