# Humanizer audit — crm-inside-sales

Input: `publishing/humanizer/crm-inside-sales.before.md` (sha256 adc407bd0753a354ee220a370610eecc621be4e2a2ddc3fc9483e383715b2242).
Output: `publishing/2026-12-15/crm-inside-sales.md` (sha256 02303fb429fe1b4e230036db9c121f32485b0af74c739225c8895126687f0114).

## Tells found and edits made

- Four-sentence paragraphs exceeded the 2–3 sentence rule. Shortened the Mia intro, the sales engagement intro (removed the run-up "Here are the parts that help most."), the service handoff, the Lee call, the duplicate-record example, and the CRM vs. sales engagement FAQ answer.
- Replaced the jargon phrase "one shared source of truth" with "one shared record they can trust".
- Kept headings, links, the illustrative-example label, and all source attributions unchanged.
- Post-humanizer copy edit: added the exact secondary phrase "inside sales tools" to the sales engagement intro in one short sentence. Facts, links, and headings are unchanged; the output sha256 above reflects this edit.

## Factual preservation

- Salesforce, HubSpot, and InsideSales links and claims are unchanged.
- The illustrative example remains labeled as illustrative, not a measured result.
- The CRM administration service link and the sales-owner boundary statement are unchanged.

## Check results

- Humanizer gate metrics: 1,340 words, 142 sentences, average 9.44 words per sentence, estimated grade 3.13, 0 sentences over 25 words.
- No em or en dashes. Paragraph sentence limit met. All 28 headings reviewed; none unreviewed.
- Plain-language review: passed. Facts preserved: yes.
