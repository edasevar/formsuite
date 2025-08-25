# formsuite Memory

Version: 0.3  
Status: active  
Last updated: 2025-08-25

> Purpose: High-signal, living project memory for fast onboarding, smooth collaboration, and decision recall. Keep concise; link deep docs.

---

## Table of Contents
- [At-a-Glance](#at-a-glance)
- [User Info](#user-info)
- [Project Brief](#project-brief)
- [Project Context](#project-context)
- [Repository Visual](#repository-visual)
- [Active Context](#active-context)
- [Decision Log](#decision-log)
- [Progress](#progress)
- [System Patterns](#system-patterns)
- [Runbooks](#runbooks)
- [Quality Bar](#quality-bar)
- [Onboarding Checklist](#onboarding-checklist)
- [Release Checklist](#release-checklist)
- [Incident Log](#incident-log)
- [Glossary](#glossary)
- [Architect Notes](#architect-notes)

---

## At-a-Glance

- Project: formsuite
- Owner: ravin
- Primary repo: local workspace (default branch: main)
- Issue board: N/A
- Environments: Dev http://localhost:3000
- Today: 2025-08-25

### Quick Links
- Docs: `README.md`
- Changelog: `CHANGELOG.md`


---

## User Info

Keep contact and preference details to speed up collaboration.

### Contacts
- Owner: <name/handle/email>
- Maintainers: <list>
- Stakeholders: <list>

### RACI (optional)

| Area | Responsible | Accountable | Consulted | Informed |
| ---- | ----------- | ----------- | --------- | -------- |
| Releases | <name> | <name> | <list> | <list> |
| Security | <name> | <name> | <list> | <list> |
| Roadmap | <name> | <name> | <list> | <list> |

### GitHub
- Username: <github-username>
- Organization(s): <orgs>
- Primary repo(s): <owner/repo>
- Default branch: <main|master>
- PR style: <small/atomic/labels>
- Issue tracker: <url>

### Preferences
- Code style: <notes>
- PRs: <size/review expectations>
- Documentation: <level of detail>

### Access
- Secrets/Keys: <where/how managed>
- Permissions: <who can deploy/merge>
- On-call: <who/rota link>

---

## Project Brief

- Project: <name>
- Owner: <team/owner>
- Date: <YYYY-MM-DD>
- Version: 0.3 (update with changes)

### Goal
2–3 sentence outcome statement. Example: Ship a fast, stable theme editor MVP for VS Code users.

### Success Metrics
- <metric> — target <value/date>
- <metric> — target <value/date>

### Scope
- In:
  - …
- Out (Non-goals):
  - …

### Risks & Assumptions
- Risks: <top 3>
- Assumptions: <key bets>
- Mitigations: <how to reduce risk>

### Links
- Repo: <url>
- Design/Docs: <url>
- Tracking: <url>

> Keep this to one page. Link details elsewhere.

---

## Project Context

Use this section to capture the practical setup and constraints for the project.

### Repository & Workspace
- Monorepo/Repo: single repo (local)
- Workspace root: `E:/ravin/PROJECTS/formsuite`
- Packages/Apps: `web` (Next.js app)

### Environments
- Dev: http://localhost:3000
- Stage: N/A
- Prod: N/A

### Tech Stack
- Frontend: Next.js 15.5.0, React 19.1.1 / React DOM 19.1.1
- Backend: Next.js App Router API routes
- DB/Storage: PostgreSQL via Prisma 6.14.0
- Infra/CI: Local development

### Tooling & Scripts
- Package manager: npm
- Key scripts: `dev`, `build`, `start`, `lint`
- Linters/Formatters: ESLint 9, Tailwind 4
- Codegen: Prisma Client

### Conventions
- Branching: trunk + short-lived branches
- Versioning: SemVer
- Commits: Conventional Commits
- Naming: descriptive, domain-oriented

### Constraints & Compliance
- Constraints: <performance/security/legal>
- Compliance: <licenses/PII/GDPR/etc>

---

## Repository Visual

High-level view of the repo to speed up onboarding and navigation.

### Directory Tree (snapshot)
```
formsuite/
  README.md
  CHANGELOG.md
  package.json (version 1.1.0)
  prisma/
    schema.prisma
    migrations/
  src/
    app/ (Next.js App Router)
    components/
    lib/
    generated/prisma/
```

### Module/Flow Diagram (optional)
```mermaid
flowchart LR
  client[Client/UI] --> api[API]
  api --> db[(DB)]
  api --> svc[Service]
  svc --> ext[External API]
```

---

## Active Context

- Today: <YYYY-MM-DD>
- Workspace: <path/name>

### Now
- [ ] Task 1
- [ ] Task 2

### This Week
- [ ] Task A
- [ ] Task B

### Next
- [ ] Task 3
- [ ] Task 4

### Blockers
- …

### Quick Links
- Issue/PR board: <url>
- Docs/Spec: <url>

### Notes
- Decisions go to Decision Log
- Update Progress weekly

---

## Decision Log

Add new entries at the top. Keep entries small (mini-ADR style).

### 2025-08-25 — Release 1.3.0 (Dashboard + enhanced validation)
- Context: Improve user flow and ensure server-side validation respects conditional logic.
- Decision: Add forms dashboard at home page and enhance server-side validation with conditional visibility.
- Alternatives: Keep starter page; rely on client-only conditional logic.
- Consequences: Better UX flow, more robust validation, dev user auto-creation for convenience.
- Links: `CHANGELOG.md#1.3.0`, `src/app/page.tsx`, `src/app/api/forms/[id]/submit/route.ts`

### 2025-08-25 — Release 1.2.0 (DnD builder + validation)
- Context: Improve builder UX and reduce invalid submissions.
- Decision: Add drag-and-drop builder UI and introduce client/server validation.
- Alternatives: Keep JSON-only editor; rely on client-only validation.
- Consequences: Better UX, stricter data quality, slightly more code surface.
- Links: `CHANGELOG.md#1.2.0`, `src/app/builder/[id]/DnDBuilder.tsx`, `src/components/FormRenderer.tsx`, `src/app/api/forms/[id]/submit/route.ts`

### 2025-08-25 — Bump react-dom to 19.1.1
- Context: Align `react-dom` with `react` 19.1.1 to avoid subtle mismatches.
- Decision: Upgrade `react-dom` from 19.1.0 → 19.1.1.
- Alternatives: Keep as-is; batch with larger upgrade.
- Consequences: Patch-level fixes; no breaking changes expected.
- Links: `package.json`

### 2025-08-25 — Release 1.1.0
- Context: New endpoints and builder editor shipped.
- Decision: Version bump 1.0.0 → 1.1.0; update docs/changelog.
- Consequences: Users gain draft schema save and publish flows.
- Links: `CHANGELOG.md`, `README.md`, `src/app/api/forms/*`

### YYYY-MM-DD — Short title
- Context: <what problem/constraint>
- Decision: <what we chose>
- Alternatives: <brief list>
- Consequences: <tradeoffs>
- Revisit: <YYYY-MM-DD>
- Links: <PR/Issue/Doc>

---

## Progress

### Milestones
- M1 — <name> — <date/owner/status>
- M2 — <name> — <date/owner/status>

### Weekly Summary
- Week of <YYYY-MM-DD>
  - Done: …
  - Next: …
  - Risks: …

### Metrics (optional)
- Build status: <badge/link>
- Test coverage: <%/link>
- Performance: <TTI/CLS/etc>

---

## System Patterns

### Architecture
- Overview: <diagram/description>
- Key components: <list>

### Data Contracts
- Schema: `prisma/schema.prisma`
- APIs:
  - `POST /api/forms` — create form
  - `GET /api/forms` — list forms
  - `GET /api/forms/[id]` — get form
  - `PUT /api/forms/[id]` — update metadata
  - `PUT /api/forms/[id]/schema` — save draft schema
  - `POST /api/forms/[id]/publish` — publish draft
  - `POST /api/forms/[id]/submit` — create submission

### Standards & Conventions
- Code style: <linters/formatters>
- Error handling: <policy>
- Logging: <levels/structure>

### Testing Strategy
- Unit: TBD
- Integration: manual flows for now
- E2E: TBD

### Operations
- Environments: <dev/stage/prod>
- Deploy: <process>
- Monitoring: <dashboards/alerts>
- Rollback: <process>

---

## Runbooks

Document common operational tasks for speed and safety. Keep steps explicit and copy-pastable.

### Local Development
1. Clone repo and install dependencies
2. Start services (DB, queues) via `docker compose up -d`
3. Run app: `npm run dev`
4. Run tests: `npm test`

### Release
1. Update version and `CHANGELOG.md`
2. Merge to default branch with green CI
3. Tag release and publish artifacts
4. Monitor dashboards and logs for 1 hour

### Rollback
1. Identify last known good tag
2. Revert or deploy previous artifact
3. Announce and open incident ticket
4. Capture root cause items in Incident Log

### Access/Secrets
- Secrets location: <vault/manager>
- Rotation policy: <cadence>
- Emergency access: <break-glass process>

---

## Quality Bar

Baseline standards required for changes to merge and release.

- Tests: Unit and integration for critical paths (>80% coverage on core modules)
- Lint/Format: No warnings; Prettier/Eslint enforced in CI
- Docs: Update README and memory sections affected by change
- Security: No critical vulnerabilities; secrets never committed
- Performance: No significant regressions vs baseline SLOs
- Accessibility (if UI): Meets WCAG 2.1 AA for new/changed components

---

## Onboarding Checklist

- [ ] Request access (repo, CI, environments, secrets)
- [ ] Read this memory and `README.md`
- [ ] Install toolchain (versions pinned)
- [ ] Run project locally (smoke test)
- [ ] Read coding conventions and PR guidelines
- [ ] Review security and data handling notes
- [ ] Pair on first change/PR

---

## Release Checklist

- [ ] Update version (SemVer)
- [ ] Update `CHANGELOG.md`
- [ ] Ensure CI green (tests/lint/build)
- [ ] Create tag/release notes
- [ ] Announce to stakeholders
- [ ] Monitor post-release and set rollback plan

---

## Incident Log

Capture notable incidents to improve reliability.

### YYYY-MM-DD — <title>
- Severity: <low/medium/high>
- Impact: <who/what>
- Timeline: <start–end>
- Root cause: <summary>
- Actions taken: <summary>
- Follow-ups: <list with owners/dates>

---

## Glossary

- Term — definition
- Acronym — expanded form

---

## Architect Notes

Use this for deeper technical thinking, ADRs, and diagrams.

### Context
- Problem: …
- Constraints: …

### Options
- Option A — <name>
  - Pros: …
  - Cons: …
- Option B — <name>
  - Pros: …
  - Cons: …

### Decision
- Selected: <option>
- Why: …
- Impact: …

### Diagram
```mermaid
flowchart LR
  A[Start] --> B{Decision}
  B -->|A| C[Path A]
  B -->|B| D[Path B]
```

### Follow-ups
- [ ] Task 1
- [ ] Task 2
