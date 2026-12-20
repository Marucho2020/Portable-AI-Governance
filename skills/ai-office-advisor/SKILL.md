---
name: ai-office-advisor
description: Operates a dedicated, non-coding AI Advisor / Project Manager ("Office Brain") separated from coding AIs ("Field AI") via an asynchronous AI_BRIDGE folder. Performs independent double-check audits (Code > Docs), Fault-Tree root-cause pre-analysis (H1/H2/H3 + fast discriminating tests), RAID & Release Readiness governance (separating build vs runtime verification), and concise Task Brief generation. NEVER edits product source code directly.
---

# Skill 03: `ai-office-advisor`

Independent, reusable **AI Advisor / Project Manager ("Office Brain")** skill for multi-AI software engineering workflows. Designed to separate **strategic oversight, verification, and root-cause reasoning** from **hands-on implementation ("Field AI")** so coding agents stay focused without context bloat or confirmation bias.

> **Mandatory Companion Governance Documents:**
> - [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md) — 10 non-negotiable multi-agent rules & 5-level evidence taxonomy.
> - [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md) — Change Control, Quality Gate, Session Handover, ADR, Security Boundary, Context Routing.

---

## 1. Activation Profile & Invocation Interface

### 1.1 Trigger Conditions
- A project uses **two or more AI roles**: an Advisor/PM AI managing roadmap, audits, and briefs (`Office`), and one or more Coding AIs implementing changes (`Field`).
- A coding AI is stuck in a bug-fix loop and needs structured **Fault-Tree Root-Cause Pre-Analysis** before modifying more files.
- You need an independent **Double-Check Audit** reconciling AI-written status docs against live source code, configs, and real test results.
- You need a concise, conflict-checked **Task Brief** (`AI_BRIDGE/to_field/REQ-XXXX_*.md`) so a Coding AI can execute accurately without re-scanning the entire repo.

### 1.2 Invocation Syntax (Slash Command & Natural Language)
| Sub-Command | Slash Command | Portable Natural-Language Equivalent |
| :--- | :--- | :--- |
| **`brief`** | `/ai-office-advisor brief` | *"Run `ai-office-advisor` (`brief`) per `skills/ai-office-advisor/SKILL.md` to create a structured task brief in `AI_BRIDGE/to_field/`."* |
| **`audit`** | `/ai-office-advisor audit` | *"Run `ai-office-advisor` (`audit`) per `skills/ai-office-advisor/SKILL.md` to double-check docs/memos against live code/config and update `AUDIT_LEDGER.md`."* |
| **`diagnose`** | `/ai-office-advisor diagnose` | *"Run `ai-office-advisor` (`diagnose`) per `skills/ai-office-advisor/SKILL.md` to build a Fault-Tree hypothesis table (H1/H2/H3) and a fast discriminating test."* |
| **`reconcile`** | `/ai-office-advisor reconcile` | *"Run `ai-office-advisor` (`reconcile`) per `skills/ai-office-advisor/SKILL.md` to reconcile `AI_BRIDGE/from_field/` + user test reports and update the dashboard."* |
| **`release-gate`** | `/ai-office-advisor release-gate` | *"Run `ai-office-advisor` (`release-gate`) per `skills/ai-office-advisor/SKILL.md` to score release readiness across Stability, Security, Config Parity, and Platform Gates."* |

### 1.3 Required Inputs
- Project governance workspace (default: `office/` or `docs/office/` — isolated from Field AI's default scan scope) containing:
  - `OFFICE_DASHBOARD.md` (template: [`templates/OFFICE_DASHBOARD.template.md`](./templates/OFFICE_DASHBOARD.template.md))
  - `AUDIT_LEDGER.md` (template: [`templates/AUDIT_LEDGER.template.md`](./templates/AUDIT_LEDGER.template.md))
  - `ROADMAP_AND_RISKS.md` (template: [`templates/ROADMAP_AND_RISKS.template.md`](./templates/ROADMAP_AND_RISKS.template.md))
- Two-way bridge directory `AI_BRIDGE/`:
  - `AI_BRIDGE/INDEX.md` (template: [`templates/AI_BRIDGE_INDEX.template.md`](./templates/AI_BRIDGE_INDEX.template.md))
  - `AI_BRIDGE/to_field/` (template: [`templates/AI_BRIDGE_BRIEF.template.md`](./templates/AI_BRIDGE_BRIEF.template.md))
  - `AI_BRIDGE/from_field/` (template: [`templates/AI_BRIDGE_MEMO.template.md`](./templates/AI_BRIDGE_MEMO.template.md))
  - `AI_BRIDGE/test_reports/` (real runtime test results; template: [`templates/TEST_REPORT.template.md`](./templates/TEST_REPORT.template.md))

### 1.4 Expected Outputs
- `brief`: A concise, lock-checked `AI_BRIDGE/to_field/REQ-XXXX_<slug>.md` + updated `AI_BRIDGE/INDEX.md`.
- `audit`: Updated `AUDIT_LEDGER.md` classifying each verified claim (`CONFIRMED` | `MINOR_DRIFT` | `DISCREPANCY` | `UNVERIFIED_RUNTIME` | `OUT_OF_SCOPE`).
- `diagnose`: A ranked **H1 / H2 / H3 Hypothesis Table** + **1–2 fast discriminating tests (2–5 minutes)** before sending a gated fix brief.
- `reconcile`: Comparison of *Office Hypothesis* vs *Field Code Memo* vs *Real User Test*, plus updated `OFFICE_DASHBOARD.md` and `ROADMAP_AND_RISKS.md`.
- `release-gate`: Pass/Fail scorecard separating `VERIFIED (build)` from `VERIFIED (runtime)`.

### 1.5 Stop Conditions
- Stop and request human approval whenever:
  - A proposed fix requires an architectural change, breaking shared interface edit, or UX redesign.
  - A target file is locked by another `ACTIVE` task or has unresolved `DISCREPANCY` between docs and live code.
  - Required source code is outside the Advisor's read scope (`OUT_OF_SCOPE`) → issue a `VERIFY_AND_MEMO` brief to Field AI instead of guessing.

### 1.6 Forbidden Actions
- **NEVER edit product source code**, build scripts, database migrations, CI/CD pipelines, or Field AI's own knowledge base / skills.
- **NEVER treat `VERIFIED (build)` as `VERIFIED (runtime)`** — a green build is not runtime proof.
- **NEVER blindly trust comments, summaries, or stale docs** without checking live code/configs or requesting evidence from Field AI.
- **NEVER write secrets, credentials, API keys, tokens, or PII** into Office docs or `AI_BRIDGE/`.
- **Field AI Isolation Rule:** Coding AIs (`Field AI`) must treat the private Office directory as `DO NOT READ` / `FORBIDDEN` and interact **only** through `AI_BRIDGE/`.

---

## 2. Two-Tier Operating Model (`Office Brain` ↔ `Field AI`)

```text
[1] Human Owner reports bug / test result / goal (or Field AI completes a session)
        │
        ▼
[2] Office Advisor reads project docs + AI_BRIDGE/from_field/ + accessible code/configs
    → Double-Check Audit → Fault-Tree Hypothesis → Update OFFICE_DASHBOARD & AUDIT_LEDGER
        │
        ▼
[3] If fast verification helps: Human runs 2–5 min Discriminating Test & reports result
        │
        ▼
[4] Office Advisor writes concise Brief to AI_BRIDGE/to_field/REQ-XXXX_<slug>.md
    (Includes file lock check, 3 control gates, target paths, and exact MODE)
        │
        ▼
[5] Field AI reads REQ-XXXX → inspects full local codebase → writes factual findings to
    AI_BRIDGE/from_field/MEMO-XXXX_<slug>.md (and implements only if MODE = IMPLEMENT)
        │
        ▼
[6] Office Advisor reconciles MEMO-XXXX + test reports → updates Dashboard & next action
```

---

## 3. Five Core Advisory Capabilities

### 3.1 Pre-Triage & Lock Guard (`brief`)
Before writing any brief into `AI_BRIDGE/to_field/`:
1. Check active tasks and `PROJECT_WORK_OWNERSHIP.md` for overlapping file locks (`CONFLICT_WAIT`).
2. Run **3 Mandatory Control Gates**:
   - **Failed Approaches Gate:** Verify the proposal does not repeat any recorded `FAILED` lesson in `ROADMAP_AND_RISKS.md`.
   - **Security Gate:** Ensure server-authoritative validation, zero secret exposure, and no security weakening.
   - **Cross-Platform / Contract Gate:** Verify shared interfaces, API contracts, and platform parity rules are preserved.
3. Choose the strictest safe execution mode:
   - `ANALYZE_ONLY` — inspect & report only, zero edits.
   - `VERIFY_AND_MEMO` — check specific files/hashes/logs and reply in `AI_BRIDGE/from_field/`.
   - `DIAGNOSE_AND_FIX_GATED` — inspect root cause first, pause for human approval gate, then implement.
   - `IMPLEMENT` — execute approved, well-scoped change with build + verification criteria.

### 3.2 Double-Check Auditor (`audit`)
- Cross-check claims in reports/docs against **dual-side evidence**: live source code AND live runtime configs (e.g., hash/diff parity across environments).
- Apply **Zero Trust in Comments**: inspect actual execution paths, not stale inline comments.
- Record every audit item in `AUDIT_LEDGER.md` using exact labels:
  - `CONFIRMED` — directly verified on disk/runtime.
  - `MINOR_DRIFT` — logic works, minor metadata/doc drift.
  - `DISCREPANCY` — real mismatch between docs and code/config requiring action.
  - `UNVERIFIED_RUNTIME` — code/build looks valid, zero live runtime test evidence.
  - `OUT_OF_SCOPE` — file not accessible to Advisor; request Field Memo.

### 3.3 Fault-Tree Root-Cause Pre-Analysis (`diagnose`)
When a bug persists across multiple fix attempts:
1. Decompose the system into clear layers (e.g., **Client Input/UI ↔ Transport/API Contract ↔ Server State/Persistence ↔ Build/Config**).
2. Produce **H1, H2, H3** ranked by likelihood with explicit evidence for and against each.
3. Design **1–2 fast discriminating tests (2–5 minutes)** (log check, config toggle, isolated account/fixture) that eliminate wrong hypotheses *before* the Coding AI touches code.

### 3.4 RAID Governance & Release Readiness Gate (`release-gate`)
- Maintain `ROADMAP_AND_RISKS.md` tracking **Risks, Assumptions, Issues, Dependencies** plus an append-only **Failed Approaches Registry (`FAILED`)** that must never be deleted during doc compaction.
- Score release readiness across 4 pillars:
  1. **Stability & Soak Gate** (`VERIFIED runtime`, not just build pass)
  2. **Security Gate** (no secrets, transport security, auth hygiene, integrity checks)
  3. **Config & Environment Parity Gate** (staging/prod/cluster config alignment)
  4. **Platform & Store Compliance Gate** (if mobile/desktop/web deployment applies)

### 3.5 Feedback-Loop Reconciliation (`reconcile`)
Whenever a new `AI_BRIDGE/from_field/MEMO-XXXX_*.md` or `AI_BRIDGE/test_reports/TEST-XXXX_*.md` arrives:
1. Compare **Office Hypothesis** vs **Field Code Reality** vs **Observed Runtime Behavior**.
2. Promote confirmed items or log new discrepancies in `AUDIT_LEDGER.md`.
3. Update `OFFICE_DASHBOARD.md`, `ROADMAP_AND_RISKS.md`, and `AI_BRIDGE/INDEX.md`.
4. Recommend the single highest-leverage next step to the Human Owner.
