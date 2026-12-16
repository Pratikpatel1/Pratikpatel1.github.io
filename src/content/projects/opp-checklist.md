---
title: "AI Renewal Checklist"
summary: "A Lightning Web Component that gives renewal reps a structured checklist on every opportunity, with an 'AI Update' button that fills in items automatically from Salesforce data and an Einstein prompt."
tags: ["Salesforce", "LWC", "Apex", "Einstein Prompt Builder"]
order: 8
---

## The problem

A renewal involves dozens of steps, from quote preparation and legal confirmation to customer health, escalations and invoicing. Reps needed one place to track all of them on the opportunity, and checking off items they could have inferred from existing data was tedious.

## The solution

A Lightning Web Component on the Opportunity record page with two sections:

- a **Renewal Checklist** that is always shown;
- an **Enterprise Discussion Checklist** that only appears for high-value opportunities.

Each row pairs a checkbox with a notes field. The component switches between a read-only view and an edit form, and keeps the user's open accordion sections across the switch.

### The "AI Update" button

An Apex service looks at every item that is unchecked *and* has no notes, and evaluates it with one of five strategies:

| Strategy | How it decides |
| --- | --- |
| Task-based | Looks for completed preparation tasks linked to the opportunity |
| NNR | Reads the non-renewal notice fields |
| Outstanding payment | Reads the account's overdue balance and records the result |
| Primary contact | Checks that a primary contact is set, and writes their name |
| Einstein AI | Sends the opportunity and account to an Einstein Prompt Builder template, which judges health, usage, value delivered, pain points, support issues, escalations and intent to renew |

Results are written back in one go, and the rep sees a message such as "Successfully updated 5 out of 8 fields". Every AI-written note starts with "AI:" so it's easy to tell apart from what a person entered.

## Engineering highlights

- **Respects existing work.** Only blank, unchecked items are candidates, so the AI never overwrites a rep's notes.
- **Robust to LLM formatting quirks.** The Apex code strips Markdown code fences and stray characters before parsing the model's JSON.
- **Security-aware.** The service runs `with sharing`, so it respects the user's record-level access.

## What I'd improve next

- Combine the two record updates into one, to reduce pressure on Salesforce governor limits.
- Expand test coverage to each AI strategy, the high-value branch and the error paths.
