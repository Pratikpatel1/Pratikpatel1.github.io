---
title: "AI Account Analysis"
summary: "A weekly AI health check for every renewal customer: an account report, a 0–100 status score and standard churn-risk categories that feed downstream reporting."
tags: ["Salesforce", "Apex", "AWS Lambda", "LangChain", "OpenAI"]
order: 2
---

## The problem

An opportunity shows one deal. An account shows the whole relationship: years of calls, emails, cases, past renewals and support history. Before renewal conversations, account managers needed a quick, reliable answer to "how healthy is this customer, and what's bothering them?", but that knowledge was scattered across records and people's memories.

## The solution

The same AI platform as the Opportunity Analysis, pointed at the Account object:

1. Every Saturday, an Apex batch builds a one-year **account timeline** of calls, emails (labelled by source), meetings and opportunities.
2. AWS runs the **Account Status** prompt chain from the prompt catalogue. The prompt includes business context, strict evidence rules for pain points, and a fixed list of churn-risk categories.
3. The LLM writes the **Account Report** (why the customer uses the product, positive and negative signals, key people, pain points, churn risks, next steps) and then converts it to structured fields.
4. Results are saved to the account: report, **Account Status**, **Status Score** (0–100) and **Churn Risk Categories**. The run then automatically triggers the pain-points processor.

## Impact

- **5,000+ accounts** with an AI account status, refreshed for roughly 140 active renewal accounts each week.
- One place to understand a customer before any renewal conversation.
- A standard set of churn-risk categories, so risk can be counted across the whole portfolio.
- The input for the pain-point tracker, the churn-risk report and the opportunity reports.

## Engineering highlights

- **One platform, many objects.** The same timeline, chain and write-back engine serves opportunities, accounts, calls and feedback records. A new analysis is a new row in the sheet.
- **Event-driven hand-offs.** The batch publishes its completion event only when fewer than 10% of records fail, so the AI never runs on a broken batch.
- **Safe updates.** A per-chain "force update" flag decides whether the AI may overwrite fields a human has already filled in.

## Lessons learned

- Large accounts produce very large prompts, so the timeline builder caps document size to stay within the model's context window.
- A downstream step that fails quietly keeps the main job running, but needs monitoring so gaps are noticed.
