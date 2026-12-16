---
title: "Renewal Call Transcript Analysis"
summary: "An automated weekly pipeline that downloads renewal call transcripts from Salesforce, detects pain points and sentiment, scores risk and generates an executive report."
role: "Sole builder: designed the architecture, built the Salesforce integration and analysis engine, wrote the AI prompt and automated the pipeline."
tags: ["Python", "Salesforce REST API", "OAuth 2.0", "Claude", "Bash", "cron"]
order: 7
---

## The problem

Renewal teams were manually reviewing call recordings and writing notes to identify at-risk accounts. With hundreds of renewal calls a quarter across more than a dozen products, there was no scalable way to pull out insights, and leadership had no consistent view of which customers were at risk and why.

## The solution

An end-to-end pipeline that replaces hours of manual review with a repeatable weekly workflow:

1. **Query Salesforce** for renewal call tasks and their metadata.
2. **Download transcripts** using OAuth 2.0 authentication, converting Lightning UI links into API download URLs.
3. **De-duplicate** using a composite key of activity date, customer and recording ID.
4. **Analyse** each transcript for 12 categories of pain points (pricing, missing features, contract inflexibility, data concerns, poor communication and more), using context-aware regular expressions that capture surrounding sentences as supporting quotes.
5. **Score risk** for each customer as High, Medium or Low, based on pain-point frequency and explicit termination language.
6. **Generate an executive report** with Claude: top pain points with quotes, per-customer breakdowns, renewal sentiment and recommendations.

A cron job runs the whole pipeline every Friday morning, with desktop notifications on success or failure.

## Impact

- **565+ transcripts** processed across 13 products and 260+ customers in a single run.
- Reports for the full dataset generated in **under a minute**.
- Gave leadership a consistent, structured view of renewal health that wasn't available before at this scale.

## Challenges and learnings

- **Quote quality over quantity.** Early versions surfaced too many low-signal quotes. Filtering out sales-rep dialogue and AI-generated summaries, so only the customer's own voice remained, significantly improved the reports.
- **Prompt engineering for structured output.** Getting a consistently structured report across hundreds of varied transcripts took several iterations; the final prompt enforces a strict schema with labelled sections and quote attribution.
- **Automation reliability.** Running reliably under cron meant handling PATH differences between shells, loading environment variables, and degrading gracefully when optional tools weren't available.
