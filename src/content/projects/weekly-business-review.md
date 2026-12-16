---
title: "AI Weekly Business Review"
summary: "Every Monday, an AWS pipeline has Claude query Salesforce through MCP, write nine analysis sections and assemble an executive renewals report for each business unit as a Google Doc."
tags: ["AWS Step Functions", "Python", "Claude", "MCP", "Salesforce", "Google Docs API"]
order: 5
---

## The problem

Leadership reviews renewals every week, separately for each business unit. Preparing that review meant pulling several Salesforce reports, working out wins, losses and retention, reading deal notes to explain why deals were at risk, and writing it all up consistently. That took hours per business unit every week, and quality depended on who wrote it.

## The solution

A serverless pipeline on AWS:

1. **Amazon EventBridge** starts an **AWS Step Functions** workflow every Monday.
2. For each business unit, a **sections Lambda** asks Claude to write nine sections: wins and losses from last week, deals about to close, at-risk renewals, late renewals, upcoming renewals, deals needing attention, and longer-term pipeline themes. **Claude fetches the Salesforce data it needs itself** through a Salesforce MCP server.
3. The sections are staged in **S3**, and a **final Lambda** has Claude write the executive summary.
4. The finished report is saved as a **Google Doc** in that week's shared Drive folder.

Prompts, per-section instructions, field definitions and output templates all live in a Google Sheet that the business team controls. The sheet also has an Apps Script menu for on-demand runs.

## Impact

- Weekly reports for **6 business units**, produced on schedule for a full year.
- About 10 minutes per business unit, fully automated, replacing hours of manual writing.
- Commentary based on evidence (customer quotes, churn reasons, recommended actions), not just numbers.

## Engineering highlights

- **Agentic data access.** Claude decides which Salesforce queries to run, so changing a section's instructions in the sheet can change the data it uses without code changes.
- **Working around the 15-minute Lambda limit.** The work is split into a sections step and a final step, with S3 staging and Step Functions orchestration.
- **Parallel generation.** Five sections run at once, cutting run time per business unit.
- **Layered AI.** The report builds on AI fields the Opportunity Analysis has already computed for every deal.

## Lessons learned

- "Succeeded" should mean every report was made. Catching per-unit failures means execution-level success can hide a missing report, so that needs its own alert.
- **Keep numbers in code.** A version 2 dashboard design computes every metric in code and lets the AI handle only the text, which makes the figures trustworthy and testable.
