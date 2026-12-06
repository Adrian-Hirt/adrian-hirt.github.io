---
title: "Tandem"
excerpt: "Tandem is a multiplayer software factory in the cloud: plans, issues and alerts go in, coding agents build and check the work in containers on your own server, and your team steers at the gates."
collection: projects
daterange: "10/2026 - Today"
orderkey: 0
tagline: "A multiplayer software factory where coding agents build and the team steers at the gates."
status: "Active"
kind: "Side project"
group: "side"
tags: ["Claude Code", "Codex", "Docker", "Postgres", "Self-hosted"]
image: "/images/projects/tandem_plan.png"
links:
  - { label: "tandem.hirt.it", url: "https://tandem.hirt.it/" }
---

**A multiplayer software factory for teams working with coding agents**

Tandem is a web app where a team works together with coding agents such as Claude Code and Codex. Plans, GitHub issues, alerts and schedules go in, agents design, build and check the work, and merged pull requests come out. The team stays in control by steering at the gates: approving commands, reviewing changes and deciding what gets merged.

Visit the project page at [tandem.hirt.it](https://tandem.hirt.it/).

### Features

- **Plans:** A plan is broken down into tasks. Each task gets an implementer and a separate verifier agent, a per-task cost, and a place in a merge queue, so a whole milestone can run with the team watching progress and budget.
- **Multiplayer sessions:** Several people can share one agent session, see the same history, answer permission requests and prompt the agent together. Sessions can also split work into subtasks that run in parallel.
- **Checks before merging:** Changes show up as a diff next to the conversation, with pull request status, reviewer feedback and a merge queue that rebases and merges one task at a time.
- **In the cloud, one container per job:** Every session runs in its own unprivileged Docker container with capped memory and CPU. Git goes through a proxy with a session token, so the repository credentials never enter the container.
- **Self-hosted:** Tandem runs on a single server or VM, started by one Docker Compose file with automatic HTTPS, the backend and Postgres. Sign-in is through GitHub, and your code and provider keys stay on your server.
- **Claude Code or Codex:** Both agents work in the same workspace, with the same history and approvals. In a plan, Codex can implement while the verifier stays on Claude Code.
- **On the phone, too:** Approve requests, follow a plan and chat with a session from a mobile device.

### Screenshots

<img src="{{"/images/projects/tandem_plan.png" | relative_url }}" alt="A plan in Tandem" style="display: block;">
*A plan broken down into tasks, each with its own implementer, verifier and cost, next to the merge queue and the budget of the plan.*

<img src="{{"/images/projects/tandem_session.png" | relative_url }}" alt="A session in Tandem" style="display: block;">
*A session shared by the whole team. Anyone in the session can prompt the agent and approve or deny its requests.*

<img src="{{"/images/projects/tandem_team.png" | relative_url }}" alt="Subtasks in Tandem" style="display: block;">
*A lead session splitting a feature into subtasks that run in parallel, with the ones that need a human flagged.*

<img src="{{"/images/projects/tandem_changes.png" | relative_url }}" alt="Reviewing changes in Tandem" style="display: block;">
*The diff, the pull request and its checks sit next to the conversation, so changes can be reviewed and committed without leaving the session.*

<img src="{{"/images/projects/tandem_mobile.png" | relative_url }}" alt="Tandem on a phone" style="display: block; max-width: 320px;">
*The progress of a plan on a phone.*
