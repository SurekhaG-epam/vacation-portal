---
name: agentic-sdlc
description: Use when planning or executing a Jira ticket through the Vacation Portal's eight-stage requirements-to-PR SDLC workflow.
argument-hint: "[Jira key] [story or stage]"
user-invocable: true
disable-model-invocation: false
---

# Agentic SDLC Workflow

1. Resolve the Jira key and supplied acceptance criteria; inspect the repository and available MCP tools.
2. Keep all ticket artifacts under `SDLC Execution/{JIRA_KEY}/`.
3. Produce and gate Requirements before Architecture; produce Architecture before Design Review; then Implementation Plan.
4. Do not begin implementation until the plan and all required stakeholder approvals are recorded.
5. Implement only approved scope, then perform Peer Review, Verification, and PR preparation in order.
6. Delegate bounded stage outputs to the matching repository agent when available. Give it the ticket, prior artifacts, constraints, and output path.
7. Record actual decisions, tests, limitations, and approvals. Never infer that a stage or tool call succeeded.
8. Use Jira/Confluence MCP only if configured and authenticated. Treat workspace filesystem MCP as read-only; normal repository edits use the active coding tools.
