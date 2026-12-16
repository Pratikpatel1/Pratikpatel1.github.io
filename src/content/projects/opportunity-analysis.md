---
title: "AI Opportunity Analysis"
summary: "An automated deal reviewer that gives every renewal in Salesforce an AI-written report, a traffic-light status, a probable outcome, churn risks and next actions."
tags: ["Salesforce", "Apex", "AWS Lambda", "SQS", "LangChain", "OpenAI"]
order: 1
---

## The problem

Renewal reps manage hundreds of opportunities, each with up to a year of emails, calls, meetings, stage changes and support tickets behind it. Managers had no fast, consistent way to answer three questions for every deal: where does this renewal really stand, is the customer likely to churn and why, and what should the rep do next?

## The solution

A pipeline connecting Salesforce, Tray.io, AWS Lambda and a large language model (LLM):

1. **Salesforce builds a timeline.** An Apex batch gathers every call, transcript, email, meeting and stage change on the deal into one chronological Markdown document and attaches it to the opportunity.
2. **A platform event starts the AI step.** A Flow calls an External Service, which routes through Tray.io to an AWS Lambda API.
3. **AWS picks the prompt chain.** A worker Lambda selects the right chain (open renewal, won, or lost) from a Google Sheet prompt catalogue, so the business team can tune prompts without a deploy.
4. **The LLM writes the report in two steps:** first a full Markdown analysis, then structured JSON that maps onto Salesforce fields and picklists.
5. **Results are written back to Salesforce:** Opportunity Report, Status (On Track / Warning / Attention Required), Probable Outcome, Engagement Health, Churn Risks, recommended Actions and customer quotes.

Reports run twice a week for every open renewal, on demand from a button on the record, and automatically when a deal closes, explaining why it was won or lost.

## Impact

- More than **7,000 opportunities** analysed since launch, with around 1,600 AI chain runs a month.
- A consistent, evidence-based status for every renewal, refreshed without anyone writing it.
- A watch list of "Attention Required" deals for managers, and structured loss analysis for every churned deal.

## Engineering highlights

- **Prompts managed as data.** Business users change prompts, models and target fields in a spreadsheet.
- **Timeline-first design.** The AI always gets the full story in one predictable format, capped to fit the model's context window.
- **Fan-out with queues.** One weekly request becomes hundreds of independent SQS jobs, with controlled concurrency and dead-letter queues.
- **Full audit trail.** Every run attaches the complete prompt and answer to the record.

## Lessons learned

- "Accepted" isn't "done". The API answers immediately, so failures further down the line need their own alerting.
- Queue settings matter at scale: one very large sweep outgrew the queue's message retention period.
- Prompts in a spreadsheet are powerful, but changes still need validating before they go live.
