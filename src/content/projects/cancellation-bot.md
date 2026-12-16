---
title: "AI Cancellation Bot"
summary: "A self-service AI chat agent that verifies the customer, finds the right subscription, records why they're leaving and submits the cancellation for human approval in Salesforce."
tags: ["Voiceflow", "Tray.io", "Salesforce", "Einstein Prompt Builder", "NetSuite", "AWS SES"]
order: 6
---

## The problem

Customers asked to cancel in many different ways: emails to a shared mailbox, emails to their account manager, forwarded threads, phone calls. For every request the renewals team had to work out who the person was, which subscription they meant, when they first gave notice (which matters for contract notice periods), and why they were leaving. Doing this by email was slow, error-prone and hard to report on.

## The solution

**The conversation (Voiceflow):**

1. The customer verifies their email address with a one-time code.
2. The bot looks up their active subscriptions, first in NetSuite and then in Salesforce.
3. It asks why they're leaving, writes a short AI summary, and asks the customer to confirm.
4. It submits the request. If the customer gets stuck, they can ask for a human, and the team receives the full chat history by email.

**Processing (Tray.io and Salesforce):** the workflow finds the open renewal opportunity, runs safety checks, saves the transcript, request date and requester, and submits the deal to a **Close Lost approval** process. A person still makes the final decision.

**Around the bot (Salesforce):**

- Cancellation emails become cases automatically.
- An **Einstein Prompt Builder** template reads long, forwarded email threads to find the date the customer *first* gave notice.
- The original email is saved as a PDF on the opportunity as evidence.
- A daily Apex batch sends reminders to customers who emailed but didn't finish the bot, and escalates after a fixed time.
- A Flow sends the final cancellation confirmation once the deal is closed.

## Impact

- **600+ cancellations** handled through the bot, with 98% completing as intended.
- Self-service cancellation at any time, without rep time, while a human still approves every loss.
- Structured cancellation reasons, dates and transcripts that feed loss analysis, churn reporting and the weekly business review.

## Engineering highlights

- **Safe by design.** The bot never guesses when subscription ownership is ambiguous. It asks for manual entry instead, and it never closes a deal itself.
- **AI where text is messy.** An LLM finds the true notice date in long email threads.
- **Unbiased data.** Only the customer's own words are saved to the transcript; the AI summary is left out so later analysis isn't skewed by the AI's wording.
- **Auditability.** Every automated step writes a dated system note on the opportunity.

## Lessons learned

- No-code tools move fast, but exporting their workflows into version control is essential for review and recovery.
- Measure completion, not just volume: comparing cancellation cases with bot submissions shows how many customers actually finish the self-service path.
