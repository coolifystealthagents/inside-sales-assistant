# Humanizer audit — lead-qualification — 2026-12-16

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Input: `publishing/humanizer/lead-qualification.before.md` (sha256 ed4dfcb3b41bcd32bf71907336993f4be0db8f943c42c4092bfb09b57cde9653).
Final: `publishing/2026-12-16/lead-qualification.md` (sha256 63a1e4b1d128617396940ed2680b0dba265e08c838d141d83d4414a97fcc8cad).

## Humanize pass
- Read the whole pre-edit draft, all sections from the H1 through References.
- Marked AI tells: long dense paragraphs in the opening sections, forced contrast wording ("The point is not to reject people"), repeated triads, corporate phrases ("sales capacity", "well-qualified outreach"), and a long definitions paragraph that packed five ideas together.
- Rewrote into short 1-2 sentence paragraphs with direct verbs and familiar words. Split the opening into small steps: what the check is, what happens without it, the three paths, and the buyer's side.
- Replaced abstract definitions with the first-party Salesforce framing (fit and ability to pay) and kept the lead-scoring distinction explicit.
- Kept every citation and link target: Salesforce, LinkedIn, and the internal inbound lead routing service link.

## Audit pass
- Read the rewritten article section by section for meaning, tone, and factual accuracy.
- Confirmed the required sheet outline headings remain in order: what lead qualification is, common criteria and methods, step-by-step process, tools and checklists with the required asset "Checklist: Lead qualification steps for 2027 GTM plans", and aligning with go-to-market strategies.
- Confirmed BANT, CHAMP, and MEDDIC descriptions still match the LinkedIn source. CHAMP is still Challenges, Authority, Money, Prioritization; MEDDIC still lists Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion.
- Confirmed the illustrative Nora example is labeled "illustrative" and no invented statistic or testimonial appears.
- Checked the internal service description against lib/additional-services.json: routing checks fields, follows written rules, and does not decide qualification, pricing, or deals. The article says the sales owner still makes the qualification call.
- Checked for visible Markdown leftovers, em dashes, and curly quotes; none remain in prose.

## Final fix pass
- Tightened remaining long sentences to meet the grade-3 target: average sentence length 8.85 words, zero sentences over 25 words, estimated Flesch-Kincaid grade 3.88.
- Added the Salesforce-cited 28% selling-time statistic and the MQL/SQL definitions to the first section, each tied to the Salesforce source; no earlier claim or link target was dropped.
- Kept the required checklist as real list items (rendered as a semantic list in the December 16 article component) and retained the FAQ bold-free plain answers and unobtrusive References section.
- Final read-through covered every heading: 26 sections reviewed, 0 unreviewed. Plain-language review true; facts preserved true.
