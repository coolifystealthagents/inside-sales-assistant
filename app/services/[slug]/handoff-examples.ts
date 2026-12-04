type HandoffExample = {
  title: string;
  request: string;
  action: string;
  handoff: string;
  routine: string;
  review: string;
};

export const handoffExamples: Readonly<Partial<Record<string, HandoffExample>>> = {
  "prospect-research": {
    "title": "A target account has two plausible buyers",
    "request": "A rep asks for a research brief before outreach. Public material lists two people with similar responsibilities, and an older CRM note names someone who has since changed roles.",
    "action": "Record each person’s current title, source, and date checked. Separate confirmed responsibilities from assumptions, and flag the choice of outreach contact for the account owner.",
    "handoff": "The rep receives a short account brief with links, a reason each contact may be relevant, and the unresolved ownership question before sending an introduction.",
    "routine": "Record the source and check date with every material update so the next rep can retrace the research.",
    "review": "Review a sample of rejected prospects with the sales owner to improve the targeting brief."
  },
  "crm-administration": {
    "title": "Two account records share an email domain",
    "request": "A lead import creates a second account alongside an existing customer record. Both contain activity history, and different reps are listed as owners.",
    "action": "Compare the identifying fields, source imports, and linked activities. Prepare a proposed cleanup with the conflicting ownership fields highlighted and leave the merge to the authorized owner.",
    "handoff": "The CRM owner receives both record links, the proposed surviving fields, and the activities that need preserving before a merge is approved.",
    "routine": "Check new imports for duplicate candidates, incomplete ownership, and unmapped fields before they enter the next routing run.",
    "review": "Review repeat import errors with the administrator and document any approved mapping change."
  },
  "meeting-coordination": {
    "title": "A prospect adds a technical reviewer",
    "request": "A booked discovery call gains a second attendee who needs a different time. The account owner wants the meeting kept together and the original notes preserved.",
    "action": "Check availability across the approved calendars, confirm the revised slot and time zone, then update the invitation and CRM activity. Carry the original agenda and attendee request forward.",
    "handoff": "The rep receives one current invitation, a confirmed attendee list, and a note about the technical question to prepare for.",
    "routine": "Before the meeting window, check invitations for missing confirmations, broken meeting links, and conflicting reschedules.",
    "review": "Compare no-shows and duplicate invites with the coordination log to identify a practical change to reminders."
  },
  "sales-follow-up": {
    "title": "A reply changes the next step",
    "request": "A prospect responds to a scheduled follow-up asking for implementation information. Another standard message is already queued for the same account.",
    "action": "Pause the pending message under the team’s rules, record the reply, and send the implementation question to the rep. Prepare an approved acknowledgment if the workflow allows one.",
    "handoff": "The rep gets the original question, the paused sequence position, and a dated task. The prospect’s reply stays attached to the right conversation.",
    "routine": "Reconcile replies and opt-outs against scheduled messages before each outreach batch.",
    "review": "Review stalled conversations with the account owners and close or reschedule the next action according to their decisions."
  },
  "pipeline-reporting": {
    "title": "A forecast changes after the reporting cutoff",
    "request": "A deal owner updates an opportunity after the weekly snapshot. The live dashboard now differs from the report being prepared for the sales meeting.",
    "action": "Retain the cutoff snapshot, record the newer change separately, and identify which totals it affects. Ask the report owner whether to publish a revision or carry it into the next cycle.",
    "handoff": "The sales lead receives the report with its cutoff time, the source records behind the difference, and a concise revision note if a change was approved.",
    "routine": "Check each report run for missing owners, empty close dates, and changes recorded beyond the agreed cutoff.",
    "review": "Review recurring exceptions with sales operations so readers know which fields need attention before the next snapshot."
  },
  "sales-enablement": {
    "title": "Two versions of a product sheet are circulating",
    "request": "A rep requests a product sheet and finds two files with different feature language. One is in a shared folder and the other is linked from the enablement library.",
    "action": "Trace the approval date and owner for each file. Flag the conflict, identify the published links, and ask the content owner to confirm the current version before redistribution.",
    "handoff": "The team gets one approved link, a list of stale references to replace, and a record of who authorized the update.",
    "routine": "Check new enablement requests against the approved library before handing an asset to a rep.",
    "review": "Review frequently requested assets with the content owner and retire superseded versions through the agreed process."
  },
  "inbound-lead-routing": {
    "title": "An inbound inquiry matches an existing account",
    "request": "A new form submission meets the usual inbound criteria, but the domain also matches an account with an active owner. Automatic assignment would send the inquiry to a different rep.",
    "action": "Compare the submission with the account record and routing rules. Preserve the inquiry timestamp and send the ownership conflict to the designated routing reviewer.",
    "handoff": "The reviewer receives both record links, the competing routing conditions, and a pending task. After confirmation, the assigned rep gets the original inquiry and its context.",
    "routine": "Check the unassigned queue and aged exceptions before each routing window closes.",
    "review": "Review repeated ownership conflicts to see whether territory definitions or account matching rules need an approved update."
  },
  "sales-proposal-administration": {
    "title": "A revised proposal changes one commercial term",
    "request": "A rep supplies a new proposal draft after pricing was approved. Most of the document matches the prior version, but one line item has changed.",
    "action": "Compare versions, flag the changed term, and gather the approved scope and pricing references. Hold the outgoing copy until the commercial owner confirms the revision.",
    "handoff": "The rep receives a versioned proposal package with the approval trail, current attachments, and the exact copy cleared for delivery.",
    "routine": "Check outgoing proposal packages for version alignment, missing attachments, and outstanding sign-offs.",
    "review": "Review revisions that repeatedly delay delivery and agree on an earlier review point with the proposal owner."
  }
};
