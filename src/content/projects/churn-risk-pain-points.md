---
title: "Churn Risks & Account Pain Points"
summary: "Turns AI-written account analysis into trackable work: every pain point becomes a Salesforce record with a category, impact score, evidence and owner, feeding a leadership churn report and dashboard."
tags: ["Salesforce", "Python", "AWS Lambda", "Claude", "S3", "Google Docs API"]
order: 3
---

## The problem

The weekly account report described each customer's problems, but only as free text inside a long document. Free text can't be assigned, tracked to resolution, counted across customers or tied to revenue. Leadership wanted to know the top reasons customers might leave, who owns fixing each problem, and whether fixing problems actually improves the renewal outlook.

## The solution

Three connected parts, all fed by the AI account report:

| Part | What it does |
| --- | --- |
| **Pain-points processor** (Python Lambda) | Extracts the pain points from each report, uses AI to filter, de-duplicate and score them, and saves them as `Account_Pain_Point__c` records |
| **Churn Risk Report** (Python Lambda) | For the largest accounts with upcoming renewals, collects their churn sections and has AI write an executive summary as a Google Doc |
| **Churn Prevention Impact dashboard** | Combines pain points with changes in renewal outlook, cached in S3 so it loads in 1–2 seconds |

The processor works in four steps: extract the "Pain Points" section with plain regular expressions (no AI cost), then three AI calls to **filter** (is it still active?), **compare** (new, or an update to an existing record?) and **score impact** (High / Medium / Low). Each pain point gets a category, impact, evidence and a status workflow (New → Assigned → Solved), so teams can work them like tickets.

## Impact

- **10,000+ pain-point records** created automatically, with stale ones cleaned up every week.
- Customer problems became owned, trackable work items instead of sentences buried in a report.
- A portfolio-wide view of why customers churn, using one fixed set of categories.
- A closed loop: each new opportunity analysis knows which problems are active and which have already been solved.

## Engineering highlights

- **Code and AI in the right places.** Parsing is done in code; judgement calls go to the AI.
- **De-duplication against history.** The compare step checks open and recently closed records, so solved problems aren't re-created.
- **Reusable AI runner.** One shared "general agent" Lambda serves many projects, with prompts kept in a spreadsheet.
- **Fast dashboards over slow data.** An S3 snapshot cache with background refresh and history.

## Lessons learned

- **Silent fallbacks are dangerous.** When a lookup failed, the code continued with an empty list and quietly weakened the duplicate check. Failed lookups should stop the run or raise an alert.
- Keeping the **evidence** on each pain point makes the AI's output reviewable and builds trust with the teams acting on it.
