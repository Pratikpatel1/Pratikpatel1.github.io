---
title: "AI Support Ticket Summary"
summary: "A weekly job that reads three years of each customer's help-desk tickets and writes a support-health summary, with sentiment and recurring issues, onto the Salesforce account."
tags: ["Salesforce", "AWS Lambda", "SQS", "MCP", "OpenAI"]
order: 4
---

## The problem

Support history is one of the strongest signals of churn risk, but it lives in a separate help-desk system. Before a renewal call, reps had to search the help desk, read dozens of tickets and guess whether the customer was frustrated. Nobody had time to do that for every account every week.

## The solution

1. Every Friday, a **scheduled Salesforce Flow** sends AWS a SOQL query defining which accounts need a summary. Sending a query instead of a list of IDs keeps the Flow simple.
2. AWS fans that out into **one queue message per account**.
3. Each job pulls the account's tickets from the help desk through an **MCP server**, builds open and closed ticket timelines, and computes 12- and 36-month statistics.
4. The LLM writes **three analyses**: open tickets (what's unresolved and urgent), closed tickets (recurring problems and resolution delays), and a combined summary with customer sentiment.
5. The summary and both timelines are saved to the Salesforce account, where the opportunity and account reports reuse them as evidence.

## Impact

- Support-ticket summaries run for **nearly 5,000 accounts**, about 140 per week.
- Support health appears next to the deal in Salesforce.
- Surfaces risk signals the sales team would otherwise miss: unresolved escalations, repeated bugs, slow responses.

## Engineering highlights

- **Incremental processing.** An account is skipped when no ticket has changed since its last summary, which saves AI cost.
- **Self-healing input size.** When a timeline is too long for the model, the oldest ticket is dropped and the call retried.
- **Divide and conquer.** Separate open and closed analyses feed one combined summary, which gives better results than one giant prompt.
- **MCP integration.** The help desk is reached through a standard tool interface rather than custom API code.

## Lessons learned

Errors from an integration must be raised and alerted on, never treated as "no data". When the help desk's credentials stopped working, the code read the error as "no tickets found" and kept reporting success.
