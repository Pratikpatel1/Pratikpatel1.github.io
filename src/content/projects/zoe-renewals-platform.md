---
title: "Zoe Renewals Platform"
summary: "A production AI agent platform that processes software renewals end to end, with a human approving every email, quote and CRM change before it happens."
role: "Wrote a ~60-page code-verified technical knowledge base for the platform, designed an AI Customer Success Manager agent to extend it, and created the architecture and workflow documentation."
tags: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript", "MCP", "LLM agents"]
order: 9
---

## The problem

Every B2B software renewal needs the same careful sequence: open communication months ahead, confirm the right contact, share pricing, send a quote, chase politely, answer replies, log everything in Salesforce, and escalate pricing, legal or cancellation questions to a person. Done by hand, this work is repetitive and easy to drop. A fully autonomous AI is risky, because one wrong email or CRM update reaches a real customer.

## The solution

Zoe is an AI agent that processes renewals herself, while the platform guarantees that a person approves every customer-facing action.

- **Deterministic code** syncs the renewals book from Salesforce and Gmail into PostgreSQL and computes churn risk, the next action and a priority for each renewal. No AI is involved, so this step is cheap, fast and predictable.
- **AI agents** choose the next move and write the words. A routing agent picks exactly one move per renewal, following the renewal calendar. Specialist agents draft outreach, follow-ups, replies and handoff briefs.
- **People** approve, hold or correct each proposal in an Approvals inbox. Only after Approve does a separate executor agent, the only one with write tools, send the email, create the quote or update Salesforce.
- **A learning loop** turns every human correction into a prompt experiment, which must reproduce the mistake and pass the full evaluation suite before it's published.

## By the numbers

| Metric | Value |
| --- | --- |
| AI agents, defined as data | 18 |
| Shared skills | 22 |
| Tools agents can call | 30 |
| Evaluation suites on the production code path | 26 |

## Engineering highlights

- **Agents as data, not code.** Each agent is a YAML card plus a prompt file, reviewed in git and published into the database. Changing behaviour is a publish, not a redeploy.
- **PostgreSQL as the queue.** Scheduled and queued runs are database rows claimed with `SELECT … FOR UPDATE SKIP LOCKED`, so two workers never take the same job and every run is auditable.
- **The approval gate.** Drafting agents have no send or write tools at all. Approving an email must carry a hash of the exact draft shown, so a reviewer can never approve a version they didn't see.
- **Evals on the real code path.** The evaluation harness feeds fixtures into the production agent code rather than a separate test prompt, and LLM judges grade the results.
- **Simple infrastructure.** Two containers plus PostgreSQL, with production, sandbox and a disposable environment for each pull request, all built from the same Dockerfiles.

## My contribution

- **Technical knowledge base.** Wrote and published about 60 pages covering architecture, agents, approvals, data model, integrations, security, testing and operations, with every claim traced back to source code.
- **Customer Success agent design.** Designed an always-on AI Customer Success Manager to complement Zoe across the whole customer lifecycle, including a shared account model, cross-agent contact locking, a coverage-aware health score and a phased rollout plan, benchmarked against Gainsight, Planhat and ChurnZero.
- **Architecture documentation.** Created the system architecture and agent workflow diagrams for stakeholders.
